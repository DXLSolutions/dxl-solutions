import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { SplitReveal } from '@/components/motion/split-reveal'
import { usePageReady } from '@/components/motion/page-transition'

import { motion } from 'motion/react'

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

/* Shared opening for inner pages: a small label, the headline, a line of intro and room to breathe. */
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

    return (
        <section id='hero' className='relative pb-24 pt-40 md:pb-36 md:pt-56'>
            <div className='shell relative'>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.8, ease: EASE_OUT }}
                >
                    <p className='text-[15px] text-ash'>
                        {label}
                    </p>
                </motion.div>

                <SplitReveal
                    as='h1'
                    text={title}
                    play={ready}
                    delay={0.1}
                    className={cn('mt-8 max-w-[17ch] text-[clamp(2.7rem,7vw,7.2rem)] font-medium leading-[0.93]', titleClassName)}
                />

                {(intro || children) && (
                    <div className='mt-12 grid gap-10 lg:grid-cols-12 lg:items-end'>
                        {intro && (
                            <motion.p
                                className='max-w-xl text-lg leading-relaxed text-bone/65 lg:col-span-6'
                                initial={{ opacity: 0, y: 24 }}
                                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                                transition={{ duration: 1, delay: 0.55, ease: EASE_OUT }}
                            >
                                {intro}
                            </motion.p>
                        )}

                        {children && (
                            <motion.div
                                className='flex flex-wrap gap-3 lg:col-span-6 lg:justify-end'
                                initial={{ opacity: 0, y: 24 }}
                                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                                transition={{ duration: 1, delay: 0.7, ease: EASE_OUT }}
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
                        transition={{ duration: 1, delay: 0.85, ease: EASE_OUT }}
                    >
                        {footer}
                    </motion.div>
                )}
            </div>
        </section>
    )
}