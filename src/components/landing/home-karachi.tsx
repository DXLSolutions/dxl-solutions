import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Tilt } from '@/components/motion/tilt'
import { SplitReveal } from '@/components/motion/split-reveal'
import { PointerGlow } from '@/components/motion/pointer-glow'
import { FocusProbe } from '@/components/motion/focus-probe'
import { ScrambleText } from '@/components/motion/scramble-text'
import { ButtonLink } from '@/components/generals/button-link'
import { SectionLabel } from '@/components/generals/section-heading'
import { Asterisk } from '@/components/generals/logo'
import { Orbit } from '@/components/landing/orbit'
import { formatTime, useNow } from '@/hooks/use-now'
import { karachiPoints } from '@/constants/company'
import { siteConfig } from '@/constants/site'

import {
    DrawLine,
    Reveal,
    Stagger,
    StaggerItem
} from '@/components/motion/reveal'

/* A live readout of the studio's local time, with the seconds ticking and the coordinates decoding in. */
const LocalTime: FC = (): ReactNode => {
    const now = useNow(1000)

    return (
        <div className='mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
            <span className='flex items-center gap-2'>
                <span aria-hidden className='relative flex size-2'>
                    <span className='absolute inset-0 animate-ping-soft rounded-full bg-ignition' />
                    <span className='relative size-2 rounded-full bg-ignition' />
                </span>
                Local time
                <span className='tabular-nums text-bone'>
                    {now ? formatTime(now, 'Asia/Karachi', true) : '--:--:--'}
                </span>
            </span>
            <span aria-hidden className='hidden h-px w-8 bg-current opacity-50 sm:block' />
            <ScrambleText text={siteConfig.coordinates} duration={1400} />
        </div>
    )
}

export const HomeKarachi: FC = (): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const wordX = useTransform(scrollYProgress, [0, 1], ['18%', '-18%'])
    const outlineX = useTransform(scrollYProgress, [0, 1], ['-24%', '24%'])
    const wordOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0, 1, 1, 0])
    const glowY = useTransform(scrollYProgress, [0, 1], [160, -160])
    const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.1, 0.8])
    const orbitScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.02, 0.96])
    return (
        <section ref={ref} id='karachi' className='relative overflow-hidden py-24 md:py-36'>
            <motion.div
                aria-hidden
                className='pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center will-change-transform'
                style={{ x: wordX }}
            >
                <span dir='rtl' lang='ur' className='select-none whitespace-nowrap text-[30vw] font-bold leading-none text-bone/[0.035]'>
                    کراچی
                </span>
            </motion.div>

            <motion.div
                aria-hidden
                className='pointer-events-none absolute inset-x-0 top-[58%] flex -translate-y-1/2 justify-center will-change-transform'
                style={{ x: outlineX, opacity: wordOpacity }}
            >
                <span
                    dir='rtl'
                    lang='ur'
                    className='type-outline select-none whitespace-nowrap text-[22vw] font-bold leading-none [--outline-color:rgb(255_56_0/0.16)] [--outline-width:1px]'
                >
                    کراچی
                </span>
            </motion.div>

            <motion.div
                aria-hidden
                className='pointer-events-none absolute right-[-10vw] top-1/2 size-[60vw] max-w-[820px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_56_0/0.18)_0%,rgb(255_56_0/0.05)_40%,transparent_68%)] lg:right-[-4vw] will-change-transform'
                style={{ y: glowY, scale: glowScale }}
            />

            <div className='shell relative grid items-center gap-16 lg:grid-cols-12'>
                <div className='lg:col-span-6'>
                    <Reveal y={16}>
                        <SectionLabel label="Home base" scramble />
                    </Reveal>

                    <SplitReveal
                        as='h2'
                        text="Based in Karachi, building for Pakistani businesses too."
                        accents={{ karachi: 'text-ignition' }}
                        className='mt-7 text-[clamp(2.4rem,4.8vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.045em]'
                    />

                    <DrawLine className='mt-8 h-[2px] w-24 bg-ignition' delay={0.4} />

                    <Reveal delay={0.15} y={12}>
                        <LocalTime />
                    </Reveal>
                     <Stagger as='ul' interval={0.08} className='mt-10 grid gap-px border border-border bg-border sm:grid-cols-2'>
                        {karachiPoints.map((point, index) => (
                            <StaggerItem key={point} as='li' y={20} className='group group/focus relative overflow-hidden bg-void'>
                                <FocusProbe />
                                <span aria-hidden className='absolute inset-0 origin-bottom scale-y-0 bg-graphite transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 max-lg:group-data-[focus=on]/focus:scale-y-100' />
                                <PointerGlow size={260} />
                                <span aria-hidden className='absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-ignition transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 max-lg:group-data-[focus=on]/focus:scale-x-100' />

                                <div className='relative flex items-start gap-3 p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 md:p-6'>
                                    <Asterisk className='mt-1 size-4 shrink-0 text-ignition transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-180 max-lg:group-data-[focus=on]/focus:rotate-180' />
                                    <span className='flex-1 text-base leading-snug text-bone/85 transition-colors duration-500 group-hover:text-bone max-lg:group-data-[focus=on]/focus:text-bone md:text-lg'>
                                        {point}
                                    </span>
                                    <span className='font-mono text-[10px] text-ash transition-colors duration-500 group-hover:text-ignition max-lg:group-data-[focus=on]/focus:text-ignition'>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>

                    <Reveal delay={0.2} className='mt-10'>
                        <ButtonLink href='/contact' size='lg' magnetic>
                            Talk to us in Karachi
                        </ButtonLink>
                    </Reveal>
                </div>

                <Reveal className='lg:col-span-6' scale={0.92} y={0} duration={1.4}>
                    <motion.div className='will-change-transform' style={{ scale: orbitScale }}>
                        <Tilt className='rounded-full' max={8} glare={false}>
                            <Orbit />
                        </Tilt>
                    </motion.div>
                </Reveal>
            </div>
        </section>
    )
}
