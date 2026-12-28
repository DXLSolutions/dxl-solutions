import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { SplitReveal } from '@/components/motion/split-reveal'
import { usePageReady } from '@/components/motion/page-transition'
import { XMarkOutline } from '@/components/generals/logo'
import { SectionLabel } from '@/components/generals/section-heading'

import {
    motion,
    useScroll,
    useTransform
} from 'motion/react'

interface PageHeroProps {
    label: string
    index?: string
    title: string
    intro?: string
    accents?: Record<string, string>
    children?: ReactNode
    footer?: ReactNode
    titleClassName?: string
}

/* Shared opening section for inner pages: label, masked headline, intro and actions. */
export const PageHero: FC<PageHeroProps> = ({
    label,
    index,
    title,
    intro,
    accents,
    children,
    footer,
    titleClassName
}): ReactNode => {
    const ready = usePageReady()
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const markRotate = useTransform(scrollYProgress, [0, 1], [0, 70])
    const markY = useTransform(scrollYProgress, [0, 1], [0, 160])
    const contentY = useTransform(scrollYProgress, [0, 1], [0, 90])
    const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

    return (
        <section ref={ref} id='hero' className='relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-48'>
            <div aria-hidden className='blueprint-grid edge-fade-radial pointer-events-none absolute inset-0' />
            <div aria-hidden className='pointer-events-none absolute -right-48 -top-40 size-[44rem] animate-breathe rounded-full bg-ignition/20 blur-[150px]' />
             <motion.div
                aria-hidden
                className='pointer-events-none absolute -right-[12vw] top-24 hidden w-[46vw] max-w-[640px] text-bone/[0.09] lg:block will-change-transform'
                style={{ rotate: markRotate, y: markY }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                transition={{ duration: 1.6, ease: EASE_OUT }}
            >
                <XMarkOutline className='h-auto w-full' />
            </motion.div>

            <motion.div className='shell relative will-change-transform' style={{ y: contentY, opacity: contentOpacity }}>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.8, ease: EASE_OUT }}
                >
                    <SectionLabel label={label} index={index} />
                </motion.div>

                <SplitReveal
                    as='h1'
                    text={title}
                    play={ready}
                    delay={0}
                    accents={accents}
                    className={cn('mt-8 max-w-[17ch] text-[clamp(2.7rem,7vw,7.2rem)] font-semibold leading-[0.93] tracking-[-0.05em]', titleClassName)}
                />

                {(intro || children) && (
                    <div className='mt-12 grid gap-10 lg:grid-cols-12 lg:items-end'>
                        {intro && (
                            <motion.p
                                className='text-lg leading-relaxed text-bone/70 md:text-xl lg:col-span-6'
                                initial={{ opacity: 0, y: 24 }}
                                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                                transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT }}
                            >
                                {intro}
                            </motion.p>
                        )}

                        {children && (
                            <motion.div
                                className='flex flex-wrap gap-3 lg:col-span-6 lg:justify-end'
                                initial={{ opacity: 0, y: 24 }}
                                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                                transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT }}
                            >
                                {children}
                            </motion.div>
                        )}
                    </div>
                )}
                 {footer && (
                    <motion.div
                        className='mt-14'
                        initial={{ opacity: 0, y: 24 }}
                        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                        transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT }}
                    >
                        {footer}
                    </motion.div>
                )}
            </motion.div>

            <motion.span
                aria-hidden
                className='absolute inset-x-0 bottom-0 block h-px origin-left bg-border'
                initial={{ scaleX: 0 }}
                animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 1.6, delay: 0.3, ease: EASE_OUT }}
            />
        </section>
    )
}