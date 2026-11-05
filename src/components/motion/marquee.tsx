import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { wrap } from '@/lib/motion'

import {
    motion,
    useAnimationFrame,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity
} from 'motion/react'

interface VelocityMarqueeProps {
    children: ReactNode
    baseVelocity?: number
    className?: string
    trackClassName?: string
    skew?: boolean
    boost?: number
}

/* Endless ticker that speeds up, skews and flips direction with the visitor's scroll. */
export const VelocityMarquee: FC<VelocityMarqueeProps> = ({
    children,
    baseVelocity = 3,
    className,
    trackClassName,
    skew = true,
    boost = 4
}): ReactNode => {
    const reduce = useReducedMotion()
    const wrapRef = useRef<HTMLDivElement>(null)
    /* The ticker only runs while it is on screen, so off screen tickers cost nothing while scrolling. */
    const onScreen = useInView(wrapRef, { margin: '200px 0px 200px 0px' })
    const baseX = useMotionValue(0)
    const { scrollY } = useScroll()
    const scrollVelocity = useVelocity(scrollY)
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, boost], { clamp: false })
    const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [10, 0, -10])
    const x = useTransform(baseX, value => `${wrap(-25, -50, value)}%`)
    const direction = useRef(1)
    const hovered = useRef(false)
    const pace = useRef(1)
useAnimationFrame((_, delta) => {
        if (reduce || !onScreen) return

        pace.current += ((hovered.current ? 0.12 : 1) - pace.current) * 0.08

        let moveBy = direction.current * baseVelocity * pace.current * (delta / 1000)
        const factor = velocityFactor.get()

        if (factor < 0) direction.current = -1
        else if (factor > 0) direction.current = 1

        moveBy += direction.current * moveBy * factor
        baseX.set(baseX.get() + moveBy)
    })

    return (
        <div
            ref={wrapRef}
            className={cn('flex overflow-hidden whitespace-nowrap', className)}
            onPointerEnter={() => { hovered.current = true }}
            onPointerLeave={() => { hovered.current = false }}
        >
            <motion.div
                className={cn('flex shrink-0 flex-nowrap will-change-transform', trackClassName)}
                style={{ x, skewX: skew && !reduce ? skewX : 0 }}
            >
                <span className='flex shrink-0 items-center'>
                    {children}
                </span>
                <span aria-hidden className='flex shrink-0 items-center'>
                    {children}
                </span>
                <span aria-hidden className='flex shrink-0 items-center'>
                    {children}
                </span>
                <span aria-hidden className='flex shrink-0 items-center'>
                    {children}
                </span>
            </motion.div>
        </div>
    )
}
