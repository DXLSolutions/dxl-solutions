import type { FC, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/constants/site'

import {
    formatTime,
    useNow
} from '@/hooks/use-now'

interface Satellite {
    city: string
    timeZone: string
    size: number
    duration: number
    offset: number
}

const SATELLITES: Satellite[] = [
    { city: "Dubai", timeZone: 'Asia/Dubai', size: 46, duration: 38, offset: 0.12 },
    { city: "London", timeZone: 'Europe/London', size: 70, duration: 58, offset: 0.55 },
    { city: "New York", timeZone: 'America/New_York', size: 94, duration: 84, offset: 0.8 }
]

/* Karachi at the centre with the other studio time zones in orbit, each showing its live local time. */
export const Orbit: FC<{ className?: string }> = ({ className }): ReactNode => {
    const now = useNow(1000)

    return (
        <div className={cn('relative mx-auto aspect-square w-full max-w-[580px]', className)}>
            <div
                aria-hidden
                className='absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,rgba(255,56,0,0.32),rgba(255,56,0,0)_22%,transparent)]'
                style={{ animationDuration: '9s' }}
            />

            {SATELLITES.map(satellite => (
                <div
                    key={`ring-${satellite.city}`}
                    aria-hidden
                    className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-bone/12'
                    style={{ width: `${satellite.size}%`, height: `${satellite.size}%` }}
                />
            ))}

            <div aria-hidden className='absolute left-1/2 top-1/2 size-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ignition/40' />

            {/* Sonar pulses that ripple out from Karachi, one after another. */}
            {[0, 0.8, 1.6].map(delay => (
                <div
                    key={delay}
                    aria-hidden
                    className='absolute left-1/2 top-1/2 size-[22%] -translate-x-1/2 -translate-y-1/2'
                >
                    <span
                        className='block size-full animate-ping-soft rounded-full border border-ignition/50'
                        style={{ animationDelay: `${delay}s` }}
                    />
                </div>
            ))}
 <div className='absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center'>
                <span aria-hidden className='relative flex size-4'>
                    <span className='absolute inset-0 animate-ping-soft rounded-full bg-ignition' />
                    <span className='relative size-4 rounded-full bg-ignition shadow-[0_0_30px_8px_rgba(255,56,0,0.45)]' />
                </span>
                <span className='mt-3 text-lg font-semibold tracking-tight'>
                    Karachi
                </span>
                <span className='font-mono text-[11px] tabular-nums text-bone/70'>
                    {now ? formatTime(now, 'Asia/Karachi') : '--:--'}
                </span>
            </div>

            {SATELLITES.map(satellite => (
                <div
                    key={satellite.city}
                    className='absolute left-1/2 top-1/2 animate-spin-slow'
                    style={{
                        width: `${satellite.size}%`,
                        height: `${satellite.size}%`,
                        marginLeft: `-${satellite.size / 2}%`,
                        marginTop: `-${satellite.size / 2}%`,
                        animationDuration: `${satellite.duration}s`,
                        animationDelay: `-${satellite.duration * satellite.offset}s`
                    }}
                >
                    <div className='absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2'>
                        <div
                            className='flex animate-spin-slow flex-col items-center'
                            style={{
                                animationDuration: `${satellite.duration}s`,
                                animationDelay: `-${satellite.duration * satellite.offset}s`,
                                animationDirection: 'reverse'
                            }}
                        >
                            <span aria-hidden className='size-2.5 rounded-full bg-bone shadow-[0_0_14px_3px_rgba(244,238,229,0.35)]' />
                            <span className='mt-2 whitespace-nowrap border border-border bg-void/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/85 backdrop-blur-sm'>
                                {satellite.city}
                                {' '}
                                <span className='tabular-nums text-ignition'>
                                    {now ? formatTime(now, satellite.timeZone) : '--:--'}
                                </span>
                            </span>
                        </div>
                    </div>
                </div>
            ))}

            <span className='absolute bottom-0 left-0 font-mono text-[10px] uppercase tracking-[0.2em] text-ash'>
                {siteConfig.coordinates}
            </span>
            <span className='absolute bottom-0 right-0 font-mono text-[10px] uppercase tracking-[0.2em] text-ash'>
                UTC+5
            </span>
        </div>
    )
}
