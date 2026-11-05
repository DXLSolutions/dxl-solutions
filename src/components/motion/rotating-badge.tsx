import type { FC, ReactNode } from 'react'
import type { MotionValue } from 'motion/react'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { Asterisk } from '@/components/generals/logo'

interface RotatingBadgeProps {
    id: string
    text: string
    rotate?: MotionValue<number>
    className?: string
}

/*
 * A round stamp: a ring of mono text that spins on its own around an ignition asterisk.
 * Pass a scroll linked `rotate` value to have it turn further as the page moves.
 * `id` must be unique on the page, it names the circular path the text follows.
 */
export const RotatingBadge: FC<RotatingBadgeProps> = ({ id, text, rotate, className }): ReactNode => {
    const pathId = `rotating-badge-${id}`

    return (
        <motion.div aria-hidden className={cn('size-24 md:size-32', className)} style={rotate ? { rotate } : undefined}>
            <div className='relative size-full rounded-full bg-void/80 text-bone ring-1 ring-bone/15 backdrop-blur-sm'>
                <svg viewBox='0 0 100 100' className='size-full animate-spin-slow'>
                    <defs>
                        <path id={pathId} d='M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0' />
                    </defs>
                    <text className='fill-current font-mono text-[8px] uppercase'>
                        <textPath href={`#${pathId}`} textLength='230' lengthAdjust='spacing'>
                            {text}
                        </textPath>
                    </text>
                </svg>
                <Asterisk className='absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 text-ignition md:size-8' />
            </div>
        </motion.div>
    )
}
