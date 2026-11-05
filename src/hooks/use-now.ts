import { useEffect, useState } from 'react'

const timeFormatters = new Map<string, Intl.DateTimeFormat>()
const offsetFormatters = new Map<string, Intl.DateTimeFormat>()

export const useNow = (interval: number = 1000): Date | null => {
    const [now, setNow] = useState<Date | null>(null)

    useEffect(() => {
        setNow(new Date())

        const id = window.setInterval(() => setNow(new Date()), interval)

        return () => window.clearInterval(id)
    }, [interval])

    return now
}

export const formatTime = (date: Date, timeZone: string, withSeconds: boolean = false): string => {
    const key = `${timeZone}-${withSeconds}`
    let formatter = timeFormatters.get(key)

    if (!formatter) {
        formatter = new Intl.DateTimeFormat('en-GB', {
            timeZone,
            hour: '2-digit',
            minute: '2-digit',
            second: withSeconds ? '2-digit' : undefined,
            hourCycle: 'h23'
        })
        timeFormatters.set(key, formatter)
    }

    return formatter.format(date)
}

export const formatOffset = (date: Date, timeZone: string): string => {
    let formatter = offsetFormatters.get(timeZone)

    if (!formatter) {
        formatter = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
        offsetFormatters.set(timeZone, formatter)
    }

    const part = formatter.formatToParts(date).find(item => item.type === 'timeZoneName')

    return part ? part.value.replace('GMT', 'UTC') : ''
}

export const getHourIn = (date: Date, timeZone: string): number => {
    const value = formatTime(date, timeZone).split(':')[0]

    return Number.parseInt(value, 10)
}
