import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { SplitReveal } from '@/components/motion/split-reveal'
import { ButtonLink } from '@/components/generals/button-link'
import { Asterisk, SLTag, SolutionsWordmark } from '@/components/generals/logo'
import { whatsappLink } from '@/constants/site'

import {
    motion,
    useMotionTemplate,
    useScroll,
    useTransform
} from 'motion/react'

interface CtaSectionProps {
    title?: string
    text?: string
    label?: string
}

/* Closing call to action: an ignition panel that opens to full bleed as it scrolls in. */
export const CtaSection: FC<CtaSectionProps> = ({
    title = "Have something to build?",
    text = "Tell us what you are planning. Every project is scoped and quoted after a short call.",
    label = "Ready for launch"
}): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] })
    const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const insetY = useTransform(enter, [0, 1], [9, 0])
    const insetX = useTransform(enter, [0, 1], [7, 0])
    const radius = useTransform(enter, [0, 1], [28, 0])
    const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`
    const wordmarkX = useTransform(pass, [0, 1], ['6%', '-28%'])
    const markRotate = useTransform(pass, [0, 1], [-12, 8])
    const markY = useTransform(pass, [0, 1], [60, -60])

    return (
        <section ref={ref} id='start' className='relative'>
            <motion.div className='on-ignition relative overflow-hidden bg-ignition text-void' style={{ clipPath }}>
                <div aria-hidden className='blueprint-grid-dark pointer-events-none absolute inset-0' />

                <motion.div
                    aria-hidden
                    className='pointer-events-none absolute -bottom-[5vw] left-0 whitespace-nowrap opacity-[0.13] will-change-transform'
                    style={{ x: wordmarkX }}
                >
                    <SolutionsWordmark className='text-[24vw] text-void' />
                </motion.div>
                <motion.div
                    aria-hidden
                    className='pointer-events-none absolute right-[6vw] top-16 hidden md:block will-change-transform'
                    style={{ rotate: markRotate, y: markY }}
                >
                    <SLTag className='h-auto w-36 text-void lg:w-48' />
                </motion.div>

                <div className='shell relative py-28 md:py-48'>
                    <Reveal y={16}>
                        <p className='flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-void/75'>
                            <Asterisk className='size-3.5 animate-spin-slow' />
                            {label}
                        </p>
                    </Reveal>

                    <SplitReveal
                        as='h2'
                        text={title}
                        className='mt-8 max-w-[13ch] text-[clamp(3rem,9vw,9.2rem)] font-semibold leading-[0.9] tracking-[-0.055em]'
                    />

                    <div className='mt-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between'>
                        <Reveal delay={0.1}>
                            <p className='max-w-md text-lg leading-relaxed text-void/80 md:text-xl'>
                                {text}
                            </p>
                        </Reveal>

                        <Reveal delay={0.2} className='flex flex-wrap gap-3'>
                            <ButtonLink href='/contact' variant='dark' size='lg' magnetic>
                                Start a project
                            </ButtonLink>
                            <ButtonLink href={whatsappLink} variant='outline-dark' size='lg' icon='whatsapp'>
                                Message us on WhatsApp
                            </ButtonLink>
                        </Reveal>
                    </div>
                </div>
            </motion.div>
        </section>
    )
}
