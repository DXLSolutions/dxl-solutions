// Server-only. Appends one form submission to a Google Sheet through a Google Apps Script web app.
// The web app URL lives in the GOOGLE_SHEET_WEBHOOK_URL setting and never reaches the browser.

import { readSetting } from '@/lib/notify/config'

export type SheetRow = Record<string, string>

export const isSheetConfigured = (): boolean => {
    return /^https:\/\/script\.google\.com\//.test(readSetting('GOOGLE_SHEET_WEBHOOK_URL'))
}

export const appendToSheet = async (row: SheetRow): Promise<void> => {
    const url = readSetting('GOOGLE_SHEET_WEBHOOK_URL')

    if (!isSheetConfigured()) throw new Error('Google Sheet is not set up.')

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(row),
            redirect: 'follow',
            signal: controller.signal
        })

        const text = await response.text()

        if (!response.ok) throw new Error(`Google Sheet answered with status ${response.status}.`)

        let result: { ok?: boolean } | null = null

        try {
            result = JSON.parse(text) as { ok?: boolean }
        }
        catch {
            throw new Error('Google Sheet did not answer as expected. Check that the script is deployed as a web app open to anyone.')
        }

        if (!result?.ok) throw new Error('Google Sheet refused the row.')
    }
    finally {
        clearTimeout(timer)
    }
}