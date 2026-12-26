import type { CSSProperties, FC, PointerEvent, ReactNode } from 'react'

import { useRef } from 'react'
import { EASE_OUT, SHEEN_TEXT } from '@/lib/motion'
import { SplitReveal } from '@/components/motion/split-reveal'
import { usePageReady } from '@/components/motion/page-transition'
import { ButtonLink } from '@/components/generals/button-link'
import { WorldClocks } from '@/components/generals/world-clocks'
import { XMarkOutline } from '@/components/generals/logo'
import { siteConfig } from '@/constants/site'

import {
    motion,
    useMotionTemplate,
    useMotionValue,
    useScroll,
    useSpring,
    useTransform
} from 'motion/react'

const HEADLINE = "IT solutions to build,\nautomate and grow\nambitious companies."

/* Fixed positions so the server and the browser render the same sparks. */
const EMBERS = [
    { left: 6, size: 3, delay: 0, duration: 11, drift: 30 },
    { left: 14, size: 2, delay: 3.2, duration: 9, drift: -18 },
    { left: 22, size: 4, delay: 6.1, duration: 12, drift: 24 },
    { left: 31, size: 2, delay: 1.4, duration: 10, drift: -30 },
    { left: 39, size: 3, delay: 7.4, duration: 13, drift: 16 },
    { left: 47, size: 2, delay: 4.6, duration: 9.5, drift: -12 },
    { left: 55, size: 3, delay: 2.2, duration: 11.5, drift: 34 },
    { left: 62, size: 5, delay: 8.3, duration: 14, drift: -26 },
    { left: 68, size: 2, delay: 0.8, duration: 10.5, drift: 20 },
    { left: 74, size: 3, delay: 5.4, duration: 12.5, drift: -22 },
    { left: 80, size: 4, delay: 2.9, duration: 11, drift: 28 },
    { left: 86, size: 2, delay: 6.8, duration: 9, drift: -16 },
    { left: 91, size: 3, delay: 1.9, duration: 13.5, drift: 12 },
    { left: 96, size: 2, delay: 4.1, duration: 10, drift: -24 }
]

export const HomeHero: FC = (): ReactNode => {
    const ready = usePageReady()
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const headlineY = useTransform(scrollYProgress, [0, 1], [0, 220])
    const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
    const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
    const markRotate = useTransform(scrollYProgress, [0, 1], [0, 110])
    const markScale = useTransform(scrollYProgress, [0, 1], [1, 1.4])
    const pointerX = useMotionValue(0)
    const pointerY = useMotionValue(0)
    const glowX = useSpring(pointerX, { stiffness: 30, damping: 18 })
    const glowY = useSpring(pointerY, { stiffness: 30, damping: 18 })
    const markX = useTransform(glowX, value => value * -0.35)
    const markY = useTransform(glowY, value => value * -0.35)
    const tiltY = useTransform(glowX, value => value * 0.025)
    const tiltX = useTransform(glowY, value => value * -0.025)
    const spotX = useMotionValue(-1000)
    const spotY = useMotionValue(-1000)
    const smoothSpotX = useSpring(spotX, { stiffness: 260, damping: 32 })
    const smoothSpotY = useSpring(spotY, { stiffness: 260, damping: 32 })
    const spotOpacity = useSpring(0, { stiffness: 120, damping: 24 })
    const spotMask = useMotionTemplate`radial-gradient(280px circle at ${smoothSpotX}px ${smoothSpotY}px, #000 0%, transparent 100%)`

    const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'mouse') return

        const rect = event.currentTarget.getBoundingClientRect()

        pointerX.set((event.clientX / window.innerWidth - 0.5) * 160)
        pointerY.set((event.clientY / window.innerHeight - 0.5) * 160)
        spotX.set(event.clientX - rect.left)
        spotY.set(event.clientY - rect.top)
        spotOpacity.set(1)
    }

    const enter = (delay: number) => ({
        initial: { opacity: 0, y: 24 },
        animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
        transition: { duration: 1, delay, ease: EASE_OUT }
    })

    return (
        <section
            ref={ref}
            id='hero'
            onPointerMove={handlePointerMove}
            onPointerLeave={() => spotOpacity.set(0)}
            className='relative flex min-h-svh flex-col overflow-hidden pt-24 md:pt-28'
        >
            <div aria-hidden className='blueprint-grid edge-fade-radial pointer-events-none absolute inset-0' />

            <motion.div
                aria-hidden
                className='pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(255_56_0/0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_56_0/0.45)_1px,transparent_1px)] [background-size:80px_80px]'
                style={{ maskImage: spotMask, WebkitMaskImage: spotMask, opacity: spotOpacity }}
            />

            <div aria-hidden className='pointer-events-none absolute inset-0 overflow-hidden [container-type:size] lg:hidden'>
                <div className='absolute left-0 top-0 size-[340px] animate-roam overflow-hidden will-change-transform [mask-image:radial-gradient(circle,#000_0%,transparent_70%)] [mask-repeat:no-repeat] [-webkit-mask-image:radial-gradient(circle,#000_0%,transparent_70%)] [-webkit-mask-repeat:no-repeat]'>
                    <div className='absolute left-0 top-0 h-[100cqh] w-[100cqw] animate-roam-grid will-change-transform [background-image:linear-gradient(to_right,rgb(255_56_0/0.4)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_56_0/0.4)_1px,transparent_1px)] [background-size:80px_80px]' />
                </div>
            </div>
             <motion.div
                aria-hidden
                className='pointer-events-none absolute inset-x-0 bottom-0 h-[75vh] overflow-hidden'
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 2, delay: 0.6, ease: EASE_OUT }}
            >
                {EMBERS.map(ember => (
                    <span
                        key={ember.left}
                        className='absolute bottom-0 rounded-full bg-ignition opacity-0 shadow-[0_0_12px_3px_rgb(255_56_0/0.55)] animate-ember'
                        style={{
                            left: `${ember.left}%`,
                            width: ember.size,
                            height: ember.size,
                            animationDelay: `${ember.delay}s`,
                            animationDuration: `${ember.duration}s`,
                            '--drift': `${ember.drift}px`
                        } as CSSProperties}
                    />
                ))}
            </motion.div>

            <motion.div
                aria-hidden
                className='pointer-events-none absolute -bottom-[38vh] -right-[22vw] aspect-square w-[92vw] max-w-[1200px] will-change-transform'
                style={{ x: glowX, y: glowY }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                transition={{ duration: 2.2, ease: EASE_OUT }}
            >
                <div className='size-full animate-breathe rounded-full bg-[radial-gradient(circle,rgba(255,56,0,0.6)_0%,rgba(255,56,0,0.2)_36%,transparent_66%)]' />
            </motion.div>

            <motion.div
                aria-hidden
                className='pointer-events-none absolute -right-[10vw] top-[10vh] w-[62vw] max-w-[820px] text-bone/[0.09] md:w-[50vw] will-change-transform'
                style={{ rotate: markRotate, scale: markScale, x: markX, y: markY }}
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1.8, delay: 0.3, ease: EASE_OUT }}
            >
                <XMarkOutline className='h-auto w-full' />
            </motion.div>
 <motion.div
                className='shell relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-ash'
                {...enter(0.05)}
            >
                <span />

                <span className='hidden md:inline'>
                    System - 002 / Ignition
                </span>
            </motion.div>

            <motion.div
                className='shell relative flex flex-1 flex-col justify-center py-10 md:py-14'
                style={{ y: headlineY, scale: headlineScale, opacity: fade, rotateX: tiltX, rotateY: tiltY, transformPerspective: 1400 }}
            >
                <motion.div {...enter(0.1)}>
                    <span className='inline-flex items-center gap-3 border border-border bg-void/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/80 backdrop-blur-md'>
                        <span aria-hidden className='relative flex size-2'>
                            <span className='absolute inset-0 animate-ping-soft rounded-full bg-ignition' />
                            <span className='relative size-2 rounded-full bg-ignition' />
                        </span>
                        Based in Karachi. Working worldwide.
                    </span>
                </motion.div>

                <SplitReveal
                    as='h1'
                    text={HEADLINE}
                    play={ready}
                    delay={0.2}
                    interval={0.07}
                    accents={{
                        automate: 'type-outline [--outline-width:2px]',
                        grow: SHEEN_TEXT
                    }}
                    className='mt-8 text-[clamp(3rem,8.6vw,9.6rem)] font-semibold leading-[0.9] tracking-[-0.055em]'
                />
            </motion.div>

            <motion.div className='shell relative pb-8 md:pb-10' style={{ opacity: fade }}>
                <div className='grid gap-10 border-t border-border pt-8 lg:grid-cols-12 lg:items-end'>
                    <div className='lg:col-span-5'>
                        <motion.p className='max-w-xl text-lg leading-relaxed text-bone/70 md:text-xl' {...enter(0.75)}>
                            DXL Solutions is an IT agency in Karachi. One senior team builds your website, mobile app, ecommerce store, AI assistants and automations, and brand, for companies in the UK, the Gulf, the US and Pakistan.
                        </motion.p>
                         <motion.div className='mt-8 flex flex-wrap gap-3' {...enter(0.9)}>
                            <ButtonLink href='/contact' size='lg' magnetic>
                                Start a project
                            </ButtonLink>
                            <ButtonLink href='/work' variant='light' size='lg' magnetic>
                                See our work
                            </ButtonLink>
                        </motion.div>
                    </div>

                    <motion.div className='lg:col-span-6 lg:col-start-7' {...enter(1.05)}>
                        <p className='mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-ash'>
                            <span>
                                Mission time
                            </span>
                            <span className='hidden sm:inline'>
                                Four time zones, one team
                            </span>
                        </p>
                        <WorldClocks />
                    </motion.div>
                </div>
            </motion.div>

            <div aria-hidden className='absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex'>
                <span className='font-mono text-[10px] uppercase tracking-[0.3em] text-ash [writing-mode:vertical-rl]'>
                    Scroll to launch
                </span>
                <span className='relative block h-20 w-px overflow-hidden bg-bone/15'>
                    <span className='absolute inset-0 animate-scan bg-ignition' />
                </span>
            </div>
        </section>
    )
}
