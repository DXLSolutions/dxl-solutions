import type { NextApiRequest, NextApiResponse } from 'next'

import { randomUUID } from 'node:crypto'
import { appendToSheet, isSheetConfigured } from '@/lib/notify/google-sheet'
import { isGmailConfigured, sendTeamEmail } from '../../lib/notify/gmail'
import { serviceOptions, timelineOptions } from '@/constants/company'
import { siteConfig } from '@/constants/site'

type ResponseData =
    | { ok: true }
    | { ok: false, message: string, fields?: Record<string, string> }

interface Inquiry {
    id: string
    name: string
    email: string
    company: string
    phone: string
    services: string[]
    timeline: string
    message: string
    source: string
}

export const config = {
    api: {
        bodyParser: {
            sizeLimit: '32kb'
        }
    }
}

const EMAIL_PATTERN = /^[^\s@<>()[\],;:"']+@[^\s@<>()[\],;:"']+\.[a-z]{2,}$/i
const RATE_WINDOW = 10 * 60 * 1000
const RATE_LIMIT = 5
const submissions = new Map<string, number[]>()

const isAllowedOrigin = (req: NextApiRequest): boolean => {
    const origin = req.headers.origin
    if (!origin) return true

    try {
        const url = new URL(origin)
        if (url.protocol === 'http:' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1')) {
            return true
        }
    }
    catch {
        return false
    }

    const allowed = new Set<string>()
    const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '')
    if (configured) allowed.add(configured)
    allowed.add('http://localhost:3000')
    allowed.add('http://127.0.0.1:3000')

    const host = req.headers.host
    if (host) {
        allowed.add(`https://${host}`)
        if (process.env.NODE_ENV !== 'production') {
            allowed.add(`http://${host}`)
        }
    }

    return allowed.has(origin)
}

const clean = (value: unknown, max: number): string => {
    if (typeof value !== 'string') return ''

    return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max)
}

const escapeHtml = (value: string): string => {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

const clientKey = (req: NextApiRequest): string => {
    const vercelForwarded = req.headers['x-vercel-forwarded-for']
    const cloudflare = req.headers['cf-connecting-ip']
    const realIp = req.headers['x-real-ip']
    const forwarded = req.headers['x-forwarded-for']
    const candidate = Array.isArray(vercelForwarded)
        ? vercelForwarded[0]
        : vercelForwarded
            || (Array.isArray(cloudflare) ? cloudflare[0] : cloudflare)
            || (Array.isArray(realIp) ? realIp[0] : realIp)
            || (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0])

    return candidate?.trim() || req.socket.remoteAddress || 'unknown'
}

const isRateLimited = (key: string): boolean => {
    const now = Date.now()
    const recent = (submissions.get(key) ?? []).filter(time => now - time < RATE_WINDOW)

    if (submissions.size > 2000) submissions.clear()

    if (recent.length >= RATE_LIMIT) {
        submissions.set(key, recent)
        return true
    }

    submissions.set(key, [...recent, now])

    return false
}

const detailRows = (inquiry: Inquiry): [string, string][] => {
    return [
        ["Name", inquiry.name],
        ["Email", inquiry.email],
        ["Company", inquiry.company || "Not given"],
        ["Phone or WhatsApp", inquiry.phone || "Not given"],
        ["Services", inquiry.services.length ? inquiry.services.join(', ') : "Not specified"],
        ["Timeline", inquiry.timeline || "Not specified"],
        ["Sent from", inquiry.source || "/contact"]
    ]
}
const buildHtml = (inquiry: Inquiry): string => {
    const rows = detailRows(inquiry).map(([label, value]) => {
        const content = label === "Email"
            ? `<a href="mailto:${escapeHtml(value)}" style="color:#0e0e0e;">${escapeHtml(value)}</a>`
            : escapeHtml(value)

        return `<tr><td style="padding:10px 0;border-bottom:1px solid #e2dacd;width:38%;font-family:'Courier New',monospace;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#5f5c59;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:10px 0;border-bottom:1px solid #e2dacd;font-size:15px;color:#0e0e0e;vertical-align:top;">${content}</td></tr>`
    }).join('')

    return `<div style="background:#0e0e0e;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#f4eee5;border-collapse:collapse;">
<tr><td style="background:#ff3800;padding:18px 28px;font-family:'Courier New',monospace;font-size:13px;font-weight:700;letter-spacing:2px;color:#0e0e0e;">DXL SOLUTIONS / NEW PROJECT BRIEF</td></tr>
<tr><td style="padding:28px;">
<p style="margin:0 0 6px;font-size:24px;font-weight:700;color:#0e0e0e;">${escapeHtml(inquiry.name)} sent a project brief</p>
<p style="margin:0 0 22px;font-size:14px;color:#5f5c59;">Submitted through the contact form on the ${escapeHtml(siteConfig.name)} website.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${rows}</table>
<p style="margin:26px 0 8px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#5f5c59;">Project</p>
<div style="white-space:pre-wrap;font-size:15px;line-height:1.6;color:#0e0e0e;">${escapeHtml(inquiry.message)}</div>
<p style="margin:28px 0 0;font-size:13px;color:#5f5c59;">Reply to this email to answer ${escapeHtml(inquiry.name)} directly.</p>
</td></tr>
</table>
</div>`
}
const buildText = (inquiry: Inquiry): string => {
    const rows = detailRows(inquiry).map(([label, value]) => `${label}: ${value}`).join('\n')

    return `New project brief from ${inquiry.name}\n\n${rows}\n\nProject:\n${inquiry.message}\n\nReply to this email to answer ${inquiry.name} directly.`
}
const handler = async (req: NextApiRequest, res: NextApiResponse<ResponseData>) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')

    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST')
        return res.status(405).json({ ok: false, message: "Method not allowed." })
    }

    if (!isAllowedOrigin(req)) {
        return res.status(403).json({ ok: false, message: "This request could not be verified." })
    }

    const body = typeof req.body === 'object' && req.body !== null ? req.body as Record<string, unknown> : {}

    if (clean(body.website, 200)) return res.status(200).json({ ok: true })

    const timeline = clean(body.timeline, 60)
    const services = Array.isArray(body.services)
        ? Array.from(new Set(body.services.filter((item): item is string => typeof item === 'string' && serviceOptions.includes(item))))
        : []

    const inquiry: Inquiry = {
        id: randomUUID(),
        name: clean(body.name, 120),
        email: clean(body.email, 200).toLowerCase(),
        company: clean(body.company, 120),
        phone: clean(body.phone, 40),
        services,
        timeline: timelineOptions.includes(timeline) ? timeline : '',
        message: clean(body.message, 5000),
        source: clean(body.source, 160)
    }
    const fields: Record<string, string> = {}

    if (inquiry.name.length < 2) fields.name = "Please tell us your name."
    if (!EMAIL_PATTERN.test(inquiry.email)) fields.email = "Please enter a valid email address."
    if (inquiry.message.length < 20) fields.message = "Please tell us a little more about the project, at least 20 characters."

    if (Object.keys(fields).length) {
        return res.status(400).json({ ok: false, message: "Please check the highlighted fields.", fields })
    }

    if (isRateLimited(clientKey(req))) {
        return res.status(429).json({ ok: false, message: `You have sent several briefs in a short time. Please wait a few minutes, or email us at ${siteConfig.email}.` })
    }

    const sheetReady = isSheetConfigured()
    const gmailReady = isGmailConfigured()

    if (!sheetReady && !gmailReady) {
        console.error('Project brief not accepted: neither GOOGLE_SHEET_WEBHOOK_URL nor the Gmail settings are filled in yet.')
        return res.status(503).json({ ok: false, message: `Our form is being set up. Please email us at ${siteConfig.email} and we will reply within one working day.` })
    }
       const tasks: Promise<void>[] = []

    if (sheetReady) {
        tasks.push(appendToSheet({
            id: inquiry.id,
            date: new Date().toISOString(),
            name: inquiry.name,
            email: inquiry.email,
            company: inquiry.company,
            phone: inquiry.phone,
            services: inquiry.services.join(', '),
            timeline: inquiry.timeline,
            message: inquiry.message,
            page: inquiry.source || '/contact'
        }).catch(error => {
            console.error('Project brief could not be added to the Google Sheet:', error instanceof Error ? error.message : 'unknown error')
            throw error
        }))
    }
    if (gmailReady) {
        tasks.push(sendTeamEmail({
            fromName: `${siteConfig.name} website`,
            replyTo: inquiry.email,
            subject: `New project brief from ${inquiry.name}`.replace(/[\r\n]+/g, ' ').slice(0, 300),
            html: buildHtml(inquiry),
            text: buildText(inquiry)
        }).catch(error => {
            console.error('Project brief email could not be sent through Gmail:', error instanceof Error ? error.message : 'unknown error')
            throw error
        }))
    }

    const results = await Promise.allSettled(tasks)

    if (!results.some(result => result.status === 'fulfilled')) {
        return res.status(500).json({ ok: false, message: `We could not send your brief just now. Please try again, or email us at ${siteConfig.email}.` })
    }

    return res.status(200).json({ ok: true })
}

export default handler
