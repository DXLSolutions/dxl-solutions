import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'

interface ParallaxProps {
    children: ReactNode
    className?: string
    offset?: number
    rotate?: number
}

/* Moves its content against the scroll for depth. Positive offset drifts up as you scroll down. */
export const Parallax: FC<ParallaxProps> = ({ children, className, offset = 80, rotate = 0 }): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
    const rotation = useTransform(scrollYProgress, [0, 1], [-rotate, rotate])

    return (
        <motion.div
            ref={ref}
            className={cn('will-change-transform', className)}
            style={{ y, rotate: rotation }}
        >
            {children}
        </motion.div>
    )
}
