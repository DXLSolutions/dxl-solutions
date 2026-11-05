import type { FC, ReactNode } from 'react'

import { motion, stagger } from 'motion/react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'

type RevealTag = 'div' | 'li' | 'ul' | 'ol' | 'section' | 'article' | 'span' | 'p' | 'dl'

const motionTags = {
    div: motion.div,
    li: motion.li,
    ul: motion.ul,
    ol: motion.ol,
    section: motion.section,
    article: motion.article,
    span: motion.span,
    p: motion.p,
    dl: motion.dl
}

const VIEWPORT = { once: true, margin: '0px 0px -10% 0px' }

interface RevealProps {
    children?: ReactNode
    className?: string
    delay?: number
    duration?: number
    y?: number
    x?: number
    scale?: number
    blur?: boolean
    as?: RevealTag
}

export const Reveal: FC<RevealProps> = ({
    children,
    className,
    delay = 0,
    duration = 1,
    y = 40,
    x = 0,
    scale = 1,
    blur = false,
    as = 'div'
}): ReactNode => {
    const Tag = motionTags[as] as typeof motion.div
    const hidden = blur ? { opacity: 0, y, x, scale, filter: 'blur(12px)' } : { opacity: 0, y, x, scale }
    const shown = blur ? { opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' } : { opacity: 1, y: 0, x: 0, scale: 1 }

    return (
        <Tag
            className={className}
            initial={hidden}
            whileInView={shown}
            viewport={VIEWPORT}
            transition={{ duration, delay, ease: EASE_OUT }}
        >
            {children}
        </Tag>
    )
}

interface StaggerProps {
    children: ReactNode
    className?: string
    delay?: number
    interval?: number
    as?: RevealTag
    play?: boolean
}

export const Stagger: FC<StaggerProps> = ({
    children,
    className,
    delay = 0,
    interval = 0.08,
    as = 'div',
    play
}): ReactNode => {
    const Tag = motionTags[as] as typeof motion.div
    const controlled = typeof play === 'boolean'

    return (
        <Tag
            className={className}
            initial='hidden'
            animate={controlled ? (play ? 'show' : 'hidden') : undefined}
            whileInView={controlled ? undefined : 'show'}
            viewport={VIEWPORT}
            variants={{
                hidden: {},
                show: { transition: { delayChildren: stagger(interval, { startDelay: delay }) } }
            }}
        >
            {children}
        </Tag>
    )
}

interface StaggerItemProps {
    children?: ReactNode
    className?: string
    y?: number
    x?: number
    as?: RevealTag
}

export const StaggerItem: FC<StaggerItemProps> = ({ children, className, y = 32, x = 0, as = 'div' }): ReactNode => {
    const Tag = motionTags[as] as typeof motion.div

    return (
        <Tag
            className={className}
            variants={{
                hidden: { opacity: 0, y, x },
                show: { opacity: 1, y: 0, x: 0, transition: { duration: 0.9, ease: EASE_OUT } }
            }}
        >
            {children}
        </Tag>
    )
}

interface DrawLineProps {
    className?: string
    delay?: number
    origin?: 'left' | 'right' | 'top'
    vertical?: boolean
}

export const DrawLine: FC<DrawLineProps> = ({ className, delay = 0, origin = 'left', vertical = false }): ReactNode => {
    return (
        <motion.span
            aria-hidden
            className={cn(
                'block bg-border',
                vertical ? 'h-full w-px' : 'h-px w-full',
                origin === 'left' && 'origin-left',
                origin === 'right' && 'origin-right',
                origin === 'top' && 'origin-top',
                className
            )}
            initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
            whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.4, delay, ease: EASE_OUT }}
        />
    )
}
