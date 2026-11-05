// Server-only. Sends form notifications from the owner's own Gmail account over authenticated SMTP.
// GMAIL_USER is the Gmail address, GMAIL_APP_PASSWORD a Google "App Password" (not the normal password),
// TEAM_EMAILS the comma separated list of people who receive each submission.

import nodemailer from 'nodemailer'
import { readList, readSetting } from '@/lib/notify/config'

interface TeamEmail {
    subject: string
    html: string
    text: string
    replyTo: string
    fromName: string
}

export const isGmailConfigured = (): boolean => {
    return Boolean(readSetting('GMAIL_USER') && readSetting('GMAIL_APP_PASSWORD'))
}

export const sendTeamEmail = async (email: TeamEmail): Promise<void> => {
    const user = readSetting('GMAIL_USER')
    const pass = readSetting('GMAIL_APP_PASSWORD').replace(/\s+/g, '')

    if (!user || !pass) throw new Error('Gmail is not set up.')

    const team = readList('TEAM_EMAILS')
    const recipients = team.length ? team : [user]

    const transport = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user, pass },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000
    })

    await transport.sendMail({
        from: { name: email.fromName, address: user },
        to: recipients,
        replyTo: email.replyTo,
        subject: email.subject,
        html: email.html,
        text: email.text
    })
}
