import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { Tilt } from '@/components/motion/tilt'
import { Stagger } from '@/components/motion/reveal'
import { Spotlight } from '@/components/motion/spotlight'
import { FocusProbe } from '@/components/motion/focus-probe'
import { VelocityMarquee } from '@/components/motion/marquee'
import { SectionHeading } from '@/components/generals/section-heading'
import { Asterisk } from '@/components/generals/logo'
import { principles } from '@/constants/company'

import {
    motion,
    useMotionTemplate,
    useScroll,
    useTransform
} from 'motion/react'

/*
 * Principles: the bone panel opens from a rounded card to full bleed as it scrolls in, a large
 * asterisk turns behind it, and each card flips up out of the page and then tilts toward the pointer.
 */
export const AboutPrinciples: FC = (): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const { scrollYProgress: unfold } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] })
    const insetX = useTransform(unfold, [0, 1], [6, 0])
    const radius = useTransform(unfold, [0, 1], [40, 0])
    const clipPath = useMotionTemplate`inset(0% ${insetX}% 0% ${insetX}% round ${radius}px)`
    const markRotate = useTransform(scrollYProgress, [0, 1], [-80, 220])
    const markY = useTransform(scrollYProgress, [0, 1], [140, -140])

    return (
        <motion.section ref={ref} id='principles' className='relative overflow-hidden bg-bone py-24 text-void md:py-36' style={{ clipPath }}>
            <div aria-hidden className='blueprint-grid-dark pointer-events-none absolute inset-0' />

            <motion.div
                aria-hidden
                className='pointer-events-none absolute -left-[12vw] bottom-[4%] w-[40vw] max-w-[560px] text-ignition/15 will-change-transform'
                style={{ rotate: markRotate, y: markY }}
            >
                <Asterisk className='h-auto w-full' />
            </motion.div>

            <div className='shell relative'>
                <SectionHeading
                    scramble
                    tone='light'
                    index='03'
                    label="Principles"
                    title="How we hold ourselves to account."
                    intro="Six commitments that shape every project, whatever its size."
                />

                <Stagger interval={0.1} className='mt-16 grid gap-4 [perspective:1400px] md:mt-20 md:grid-cols-2 lg:grid-cols-3'>
                    {principles.map((principle, index) => (
                        <motion.div
                            key={principle.title}
                            className='group/focus relative h-full origin-bottom'
                            variants={{
                                hidden: { opacity: 0, y: 70, rotateX: -32 },
                                show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 1.1, ease: EASE_OUT } }
                            }}
                        >
                            <FocusProbe />
                            <Tilt className='h-full' max={6} glare={false}>
                                <Spotlight tone='light' className='flex h-full flex-col'>
                                    <div className='flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-void/60'>
                                        <span>
                                            Principle {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <Asterisk className='size-4 text-ignition transition-transform duration-700 group-hover:rotate-90 max-lg:group-data-[focus=on]/focus:rotate-90' />
                                    </div>

                                    <span
                                        aria-hidden
                                        className={cn(
                                            'type-outline pointer-events-none absolute -bottom-6 -right-2 select-none text-[7rem] font-semibold leading-none tracking-[-0.06em] transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [--outline-color:rgb(14_14_14/0.08)] [--outline-width:1px]',
                                            'group-hover:-translate-y-2 group-hover:[--outline-color:rgb(255_56_0/0.35)] max-lg:group-data-[focus=on]/focus:-translate-y-2 max-lg:group-data-[focus=on]/focus:[--outline-color:rgb(255_56_0/0.35)]'
                                        )}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    <h3 className='mt-14 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-[1.75rem]'>
                                        {principle.title}
                                    </h3>

                                    <p className='relative mt-3 leading-relaxed text-void/70'>
                                        {principle.text}
                                    </p>
                                </Spotlight>
                            </Tilt>
                        </motion.div>
                    ))}
                </Stagger>
            </div>
        </motion.section>
    )
}

/* A scroll reactive tape of the six principles, alternating solid and outlined type. */
export const PrinciplesTape: FC = (): ReactNode => {
    return (
        <div aria-hidden className='overflow-hidden border-b border-border py-8 md:py-12'>
            <VelocityMarquee baseVelocity={1.4} boost={3}>
                {principles.map((principle, index) => (
                    <span key={principle.title} className='flex items-center'>
                        <span
                            className={cn(
                                /* DXL CHANGE: naya font (sirf ye ek line) */ 'px-6 font-heading text-[clamp(2.2rem,5.4vw,5rem)] font-semibold leading-none tracking-[-0.04em] md:px-10',
                                index % 2 === 1 && 'type-outline [--outline-width:1.5px]'
                            )}
                        >
                            {principle.title}
                        </span>
                        <Asterisk className='size-8 shrink-0 animate-spin-slow text-ignition md:size-11' />
                    </span>
                ))}
            </VelocityMarquee>
        </div>
    )
}
