import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface RollTextProps {
    text: string
    className?: string
}

/* Letters roll up and are replaced from below when the parent ".group" is hovered or focused. */
export const RollText: FC<RollTextProps> = ({ text, className }): ReactNode => {
    const letters = Array.from(text)

    return (
        <span className={cn('relative inline-flex overflow-hidden', className)}>
            <span className='sr-only'>
                {text}
            </span>

            <span aria-hidden className='inline-flex'>
                {letters.map((letter, index) => (
                    <span
                        key={index}
                        className='inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full'
                        style={{ transitionDelay: `${index * 14}ms` }}
                    >
                        {letter === ' ' ? ' ' : letter}
                    </span>
                ))}
            </span>

            <span aria-hidden className='absolute left-0 top-full inline-flex'>
                {letters.map((letter, index) => (
                    <span
                        key={index}
                        className='inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full'
                        style={{ transitionDelay: `${index * 14}ms` }}
                    >
                        {letter === ' ' ? ' ' : letter}
                    </span>
                ))}
            </span>
        </span>
    )
}
