import type { CSSProperties, FC, PointerEvent, ReactNode } from 'react'

import Image from 'next/image'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/hooks/use-media-query'
import { EASE_IN_OUT, EASE_OUT, SHEEN_TEXT } from '@/lib/motion'
import { Tilt } from '@/components/motion/tilt'
import { SplitReveal } from '@/components/motion/split-reveal'
import { RotatingBadge } from '@/components/motion/rotating-badge'
import { FocusProbe } from '@/components/motion/focus-probe'
import { DrawLine, Reveal, Stagger, StaggerItem } from '@/components/motion/reveal'
import { ButtonLink } from '@/components/generals/button-link'
import { SectionLabel } from '@/components/generals/section-heading'
import { Asterisk } from '@/components/generals/logo'
import { founder } from '@/constants/company'
import { siteConfig } from '@/constants/site'

import {
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform
} from 'motion/react'

/* Sparks that rise off the glowing X in the founder's hand. Fixed values keep server and browser in step. */
const SPARKS = [
    { left: 12, bottom: 40, size: 3, delay: 0, duration: 6.5, drift: 14 },
    { left: 19, bottom: 44, size: 2, delay: 1.6, duration: 5.5, drift: -10 },
    { left: 26, bottom: 38, size: 4, delay: 3.1, duration: 7.5, drift: 18 },
    { left: 33, bottom: 42, size: 2, delay: 0.8, duration: 6, drift: -16 },
    { left: 40, bottom: 39, size: 3, delay: 2.4, duration: 7, drift: 10 },
    { left: 47, bottom: 43, size: 2, delay: 4.2, duration: 5.8, drift: -12 },
    { left: 22, bottom: 30, size: 2, delay: 5.1, duration: 8, drift: 22 },
    { left: 36, bottom: 32, size: 3, delay: 3.8, duration: 6.8, drift: -20 }
]

const CORNERS = [
    'left-4 top-4 border-l-2 border-t-2',
    'right-4 top-4 border-r-2 border-t-2',
    'bottom-4 left-4 border-b-2 border-l-2',
    'bottom-4 right-4 border-b-2 border-r-2'
]

const FACTS = [
    { label: "Role", value: founder.role },
    { label: "Studio", value: siteConfig.name },
    { label: "Base", value: siteConfig.location },
    { label: "Clients in", value: "The UK, the Gulf, the US and Pakistan" }
]

/*
 * The founder on a dark stage. On entry an ignition curtain rises and lifts away to reveal the
 * portrait, a light sweeps across it and sparks rise off the X. With the mouse the portrait,
 * the glow behind it and the outlined word move at different depths; on scroll the portrait
 * eases out of a zoom and the badge turns.
 */
export const AboutFounder: FC = (): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const wordX = useTransform(scrollYProgress, [0, 1], ['12%', '-32%'])
    const stageY = useTransform(scrollYProgress, [0, 1], [70, -70])
    const photoScale = useTransform(scrollYProgress, [0.05, 0.55], [1.2, 1])
    const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.1, 0.85])
    const badgeRotate = useTransform(scrollYProgress, [0, 1], [-120, 200])
    const desktop = useMediaQuery('(min-width: 1024px)')
    const standUp = useTransform(scrollYProgress, [0.02, 0.32], [28, 0])
    const pointerX = useMotionValue(0)
    const pointerY = useMotionValue(0)
    const springX = useSpring(pointerX, { stiffness: 60, damping: 18 })
    const springY = useSpring(pointerY, { stiffness: 60, damping: 18 })
    const photoX = useTransform(springX, value => value * -18)
    const photoY = useTransform(springY, value => value * -18)
    const glowX = useTransform(springX, value => value * 60)
    const glowY = useTransform(springY, value => value * 60)
    const wordShift = useTransform(springX, value => value * 40)

    const handleMove = (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'mouse') return

        const rect = event.currentTarget.getBoundingClientRect()

        pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
        pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
    }

    const handleLeave = () => {
        pointerX.set(0)
        pointerY.set(0)
    }

    const timing = (duration: number, delay = 0) => ({
        duration: reduce ? 0 : duration,
        delay: reduce ? 0 : delay,
        ease: EASE_IN_OUT
    })

    return (
        <section
            ref={ref}
            id='founder'
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className='relative overflow-hidden bg-[linear-gradient(to_bottom,var(--void),#000_16%,#000_84%,var(--void))] py-24 md:py-40'
        >
            <div aria-hidden className='blueprint-grid edge-fade-radial pointer-events-none absolute inset-0 opacity-70' />

            <motion.div aria-hidden className='pointer-events-none absolute left-0 top-[6%] whitespace-nowrap will-change-transform' style={{ x: wordX }}>
                <motion.span
                    /* DXL CHANGE: naya font (sirf ye ek line) */ className='type-outline block select-none font-heading text-[clamp(8rem,24vw,24rem)] font-semibold uppercase leading-none tracking-[-0.05em] [--outline-color:rgb(255_56_0/0.18)] [--outline-width:1px]'
                    style={{ x: wordShift }}
                >
                    Founder
                </motion.span>
            </motion.div>

            <div className='shell relative grid items-center gap-20 lg:grid-cols-12 lg:gap-16'>
                <div className='relative lg:col-span-6'>
                    <motion.div
                        aria-hidden
                        className='pointer-events-none absolute -inset-[18%] rounded-full will-change-transform'
                        style={{ x: glowX, y: glowY, scale: glowScale }}
                    >
                        <div className='size-full animate-breathe rounded-full bg-[radial-gradient(circle,rgb(255_56_0/0.42)_0%,rgb(255_56_0/0.12)_38%,transparent_66%)]' />
                    </motion.div>

                    {/* Below lg there is no mouse depth, so the portrait stands up out of the page as it scrolls in. */}
                    <motion.div className='relative' style={desktop ? { y: stageY } : { y: stageY, rotateX: standUp, transformPerspective: 1200, transformOrigin: '50% 100%' }}>
                        <Tilt className='chamfer relative aspect-[4/5] overflow-hidden bg-black [--chamfer:32px]' max={5}>
                            <motion.div
                                className='absolute inset-0'
                                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                                transition={timing(0.7)}
                            >
                                <motion.div className='absolute -inset-[4%] will-change-transform' style={{ scale: photoScale, x: photoX, y: photoY }}>
                                    <Image
                                        src={founder.photo.src}
                                        alt={founder.name ? `${founder.name}, ${founder.role} of ${siteConfig.name}` : founder.photo.alt}
                                        fill
                                        sizes='(min-width: 1024px) 46vw, 100vw'
                                        className='object-cover'
                                        style={{ objectPosition: founder.photo.position }}
                                    />
                                </motion.div>
                            </motion.div>

                            <motion.span
                                aria-hidden
                                className='absolute inset-0 bg-ignition'
                                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                                whileInView={{ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'] }}
                                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                                transition={{ ...timing(1.6), times: [0, 0.45, 1] }}
                            />

                            <motion.span
                                aria-hidden
                                className='pointer-events-none absolute inset-y-0 left-0 w-1/2 mix-blend-overlay'
                                initial={{ x: '-120%' }}
                                whileInView={{ x: '320%' }}
                                viewport={{ once: true }}
                                transition={{ duration: reduce ? 0 : 1.6, delay: reduce ? 0 : 1.7, ease: EASE_OUT }}
                            >
                                <span className='block size-full -skew-x-12 bg-linear-to-r from-transparent via-bone/30 to-transparent' />
                            </motion.span>

                            <div aria-hidden className='pointer-events-none absolute inset-0'>
                                {SPARKS.map(spark => (
                                    <span
                                        key={`${spark.left}-${spark.bottom}`}
                                        className='absolute rounded-full bg-ignition opacity-0 shadow-[0_0_10px_3px_rgb(255_56_0/0.6)] animate-ember'
                                        style={{
                                            left: `${spark.left}%`,
                                            bottom: `${spark.bottom}%`,
                                            width: spark.size,
                                            height: spark.size,
                                            animationDelay: `${spark.delay}s`,
                                            animationDuration: `${spark.duration}s`,
                                            '--drift': `${spark.drift}px`
                                        } as CSSProperties}
                                    />
                                ))}
                            </div>

                            <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/85 to-transparent' />

                            {CORNERS.map((corner, index) => (
                                <motion.span
                                    key={corner}
                                    aria-hidden
                                    className={cn('pointer-events-none absolute size-7 border-ignition', corner)}
                                    initial={{ opacity: 0, scale: 1.6 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: reduce ? 0 : 1.5 + index * 0.08, ease: EASE_OUT }}
                                />
                            ))}

                            <motion.div
                                className='absolute inset-x-6 top-5 flex items-center justify-between pl-6 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/75'
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: reduce ? 0 : 1.8 }}
                            >
                                <span>
                                    Fig. 01 / Founder
                                </span>
                                <span className='flex items-center gap-2'>
                                    <span aria-hidden className='size-1.5 animate-blink rounded-full bg-ignition' />
                                    Live
                                </span>
                            </motion.div>

                            <motion.div
                                className='absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 px-2'
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, delay: reduce ? 0 : 1.9, ease: EASE_OUT }}
                            >
                                <span className='flex flex-col'>
                                    <span className='text-lg font-semibold tracking-[-0.02em] text-bone md:text-xl'>
                                        {founder.name || founder.role}
                                    </span>
                                    <span className='font-mono text-[10px] uppercase tracking-[0.22em] text-bone/65'>
                                        {founder.name ? `${founder.role}, ${siteConfig.name}` : siteConfig.name}
                                    </span>
                                </span>
                                <span className='hidden font-mono text-[10px] uppercase tracking-[0.22em] text-bone/65 sm:block'>
                                    {siteConfig.coordinates}
                                </span>
                            </motion.div>
                        </Tilt>
                    </motion.div>

                    <Reveal y={0} scale={0.4} delay={1.2} className='absolute -bottom-12 right-2 z-20 lg:-right-12'>
                        <RotatingBadge
                            id='founder'
                            text={`${founder.role} · ${siteConfig.name} · Karachi · `}
                            rotate={badgeRotate}
                        />
                    </Reveal>
                </div>

                <div className='lg:col-span-6 lg:pl-6'>
                    <Reveal y={16}>
                        <SectionLabel index='01' label="The founder" scramble />
                    </Reveal>

                    <SplitReveal
                        as='h2'
                        text={"The person\nbehind the X."}
                        accents={{ x: SHEEN_TEXT }}
                        className='mt-7 text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em]'
                    />

                    {founder.name && (
                        <Reveal delay={0.2} y={12}>
                            <p className='mt-6 text-2xl font-semibold tracking-[-0.02em] md:text-3xl'>
                                {founder.name}
                            </p>
                        </Reveal>
                    )}

                    <svg aria-hidden viewBox='0 0 240 40' fill='none' className='mt-6 h-8 w-48 text-ignition'>
                        <motion.path
                            d='M2 28 C 30 6, 62 40, 96 20 S 160 4, 196 22 S 230 30, 238 14'
                            stroke='currentColor'
                            strokeWidth='2.5'
                            strokeLinecap='round'
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : 0.5, ease: EASE_IN_OUT }}
                        />
                    </svg>

                    <Reveal delay={0.15} blur>
                        <p className='mt-8 max-w-xl text-lg leading-relaxed text-bone/75 md:text-xl'>
                            DXL Solutions started inside DXL, as the in-house team that built its identity, its platforms and its marketing. Doing that work for our own company taught us how brand, product and growth have to connect.
                        </p>
                    </Reveal>

                    <Reveal delay={0.25} blur>
                        <p className='mt-5 max-w-xl text-lg leading-relaxed text-bone/75 md:text-xl'>
                            Our founder opened that team up to other companies with one rule that still holds: the people on your first call are the people who do the work.
                        </p>
                    </Reveal>

                    <Stagger as='dl' interval={0.09} className='mt-12 border-t border-border'>
                        {FACTS.map(fact => (
                            <StaggerItem key={fact.label} y={18} className='group group/focus relative grid grid-cols-[8rem_1fr] items-baseline gap-4 border-b border-border py-4'>
                                <FocusProbe />
                                <span aria-hidden className='absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-ignition transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 max-lg:group-data-[focus=on]/focus:scale-x-100' />
                                <dt className='flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                    <Asterisk className='size-3 text-ignition transition-transform duration-700 group-hover:rotate-90 max-lg:group-data-[focus=on]/focus:rotate-90' />
                                    {fact.label}
                                </dt>
                                <dd className='text-bone/90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 max-lg:group-data-[focus=on]/focus:translate-x-1.5'>
                                    {fact.value}
                                </dd>
                            </StaggerItem>
                        ))}
                    </Stagger>

                    <DrawLine className='mt-10 h-[2px] w-24 bg-ignition' delay={0.3} />

                    <Reveal delay={0.2} className='mt-8'>
                        <ButtonLink href='/contact' size='lg' magnetic>
                            Start a conversation
                        </ButtonLink>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
