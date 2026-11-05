import type { FC, PointerEvent, ReactNode } from 'react'

import { useRef } from 'react'
import { cn } from '@/lib/utils'

import {
    motion,
    useMotionTemplate,
    useMotionValue,
    useSpring
} from 'motion/react'

interface TiltProps {
    children: ReactNode
    className?: string
    max?: number
    glare?: boolean
}

/* 3D tilt toward the pointer with a soft light that follows it. Mouse only. */
export const Tilt: FC<TiltProps> = ({ children, className, max = 7, glare = true }): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const rotateX = useSpring(0, { stiffness: 150, damping: 18 })
    const rotateY = useSpring(0, { stiffness: 150, damping: 18 })
    const glareX = useMotionValue(50)
    const glareY = useMotionValue(50)
    const glareOpacity = useSpring(0, { stiffness: 120, damping: 20 })
    const background = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(244, 238, 229, 0.16), transparent 55%)`

    const handleMove = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse' || !ref.current) return

        const rect = ref.current.getBoundingClientRect()
        const px = (event.clientX - rect.left) / rect.width
        const py = (event.clientY - rect.top) / rect.height

        rotateY.set((px - 0.5) * max * 2)
        rotateX.set(-(py - 0.5) * max * 2)
        glareX.set(px * 100)
        glareY.set(py * 100)
        glareOpacity.set(1)
    }

    const handleLeave = () => {
        rotateX.set(0)
        rotateY.set(0)
        glareOpacity.set(0)
    }

    return (
        <motion.div
            ref={ref}
            className={cn('relative [transform-style:preserve-3d]', className)}
            style={{ rotateX, rotateY, transformPerspective: 1100 }}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
        >
            {children}

            {glare && (
                <motion.div
                    aria-hidden
                    className='pointer-events-none absolute inset-0 z-10'
                    style={{ background, opacity: glareOpacity }}
                />
            )}
        </motion.div>
    )
}
