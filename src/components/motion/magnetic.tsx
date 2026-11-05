import type { FC, PointerEvent, ReactNode } from 'react'

import { useRef } from 'react'
import { motion, useSpring } from 'motion/react'
import { cn } from '@/lib/utils'

interface MagneticProps {
    children: ReactNode
    className?: string
    strength?: number
}

/* Pulls its child toward the pointer while hovered, then springs back. Mouse only. */
export const Magnetic: FC<MagneticProps> = ({ children, className, strength = 0.3 }): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const x = useSpring(0, { stiffness: 200, damping: 16, mass: 0.4 })
    const y = useSpring(0, { stiffness: 200, damping: 16, mass: 0.4 })

    const handleMove = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse' || !ref.current) return

        const rect = ref.current.getBoundingClientRect()

        x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
        y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
    }

    const handleLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            className={cn('inline-flex', className)}
            style={{ x, y }}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
        >
            {children}
        </motion.div>
    )
}
