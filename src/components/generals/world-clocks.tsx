import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { cityClocks } from '@/constants/company'

import {
    formatOffset,
    formatTime,
    useNow
} from '@/hooks/use-now'

interface WorldClocksProps {
    className?: string
}

/* Live local time in the four cities the studio works across. Rendered after mount to stay hydration safe. */
export const WorldClocks: FC<WorldClocksProps> = ({ className }): ReactNode => {
    const now = useNow(1000)

    return (
        <dl className={cn('grid grid-cols-2 border-l border-t border-border sm:grid-cols-4', className)}>
            {cityClocks.map((city, index) => {
                const time = now ? formatTime(now, city.timeZone, true) : '--:--:--'
                const [hours, minutes, seconds] = time.split(':')

                return (
                    <div key={city.code} className='relative border-b border-r border-border px-4 py-4 md:px-5'>
                        <dt className='flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ash'>
                            <span className='flex items-center gap-2'>
                                {index === 0 && (
                                    <span aria-hidden className='relative flex size-1.5'>
                                        <span className='absolute inset-0 animate-ping-soft rounded-full bg-ignition' />
                                        <span className='relative size-1.5 rounded-full bg-ignition' />
                                    </span>
                                )}
                                {city.city}
                            </span>
                            <span>
                                {now ? formatOffset(now, city.timeZone) : 'UTC'}
                            </span>
                        </dt>

                        <dd className='mt-2 font-mono text-2xl font-semibold tabular-nums tracking-tight text-bone md:text-[1.7rem]'>
                            {hours}
                            <span className='animate-blink text-ignition'>
                                :
                            </span>
                            {minutes}
                            <span className='ml-1 text-sm text-ash'>
                                {seconds}
                            </span>
                        </dd>
                    </div>
                )
            })}
        </dl>
    )
}
