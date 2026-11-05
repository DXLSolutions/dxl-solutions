import type { FC, PointerEvent, ReactNode } from 'react'

import { cn } from '@/lib/utils'

import {
    motion,
    useMotionTemplate,
    useMotionValue
} from 'motion/react'

interface SpotlightProps {
    children: ReactNode
    className?: string
    tone?: 'dark' | 'light'
}

/* Card with an ignition glow that tracks the pointer across its surface. */
export const Spotlight: FC<SpotlightProps> = ({ children, className, tone = 'dark' }): ReactNode => {
    const x = useMotionValue(-400)
    const y = useMotionValue(-400)
    const glow = tone === 'dark' ? 'rgba(255, 56, 0, 0.16)' : 'rgba(255, 56, 0, 0.22)'
    const background = useMotionTemplate`radial-gradient(460px circle at ${x}px ${y}px, ${glow}, transparent 70%)`

    const handleMove = (event: PointerEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect()

        x.set(event.clientX - rect.left)
        y.set(event.clientY - rect.top)
    }

    return (
        <div
            onPointerMove={handleMove}
            className={cn(
                'group relative overflow-hidden border p-7 transition-colors duration-500 md:p-9',
                tone === 'dark' ? 'border-border bg-graphite/40 hover:border-bone/25' : 'border-void/15 bg-bone hover:border-void/30',
                className
            )}
        >
            <motion.div
                aria-hidden
                className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100'
                style={{ background }}
            />

            <div className='relative h-full'>
                {children}
            </div>
        </div>
    )
}
