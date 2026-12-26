import type { FC, PointerEvent, ReactNode } from 'react'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { useMediaQuery } from '@/hooks/use-media-query'
import { SplitReveal } from '@/components/motion/split-reveal'
import { ButtonLink } from '@/components/generals/button-link'
import { Asterisk } from '@/components/generals/logo'
import { scrollToTarget, useSmoothScroll } from '@/components/motion/smooth-scroll'
import { GalleryPanel, accentOf } from '@/components/landing/gallery-panel'
import { allWork } from '@/constants/work'

import {
    AnimatePresence,
    motion,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity
} from 'motion/react'

const pad = (value: number): string => String(value).padStart(2, '0')

const evenly = (count: number, end = 1): number[] => {
    return Array.from({ length: count }, (_, index) => (index / Math.max(1, count - 1)) * end)
}

/* A two digit counter whose number rolls up whenever it changes. */
const RollingCounter: FC<{ value: number, total: number }> = ({ value, total }): ReactNode => {
    return (
        <p aria-hidden className='flex items-baseline gap-2 font-mono uppercase tracking-[0.2em] text-ash'>
            <span className='relative inline-flex h-[2.6rem] w-[3.4rem] overflow-hidden text-[2.4rem] font-semibold leading-none tracking-[-0.04em] text-bone max-lg:h-8 max-lg:w-10 max-lg:text-[1.8rem]'>
                <AnimatePresence initial={false}>
                    <motion.span
                        key={value}
                        className='absolute inset-0'
                        initial={{ y: '100%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '-100%' }}
                        transition={{ duration: 0.6, ease: EASE_OUT }}
                    >
                        {pad(value + 1)}
                    </motion.span>
                </AnimatePresence>
            </span>
            <span className='text-[11px]'>
                {`/ ${pad(total)}`}
            </span>
        </p>
    )
}

/*
 * Selected work. From lg up the section pins while scrolling slides a track of layered project
 * panels sideways: every layer of a panel moves at its own speed, the panel in focus opens to full
 * colour, the stage glows in that client's colour and its name drifts huge behind the track, and the
 * pointer tilts the whole stage. A chip per project jumps straight to it. Below lg it is a snap
 * carousel with the same layered parallax driven by the swipe.
 */
export const WorkGallery: FC = (): ReactNode => {
    const desktop = useMediaQuery('(min-width: 1024px)')
    const lenis = useSmoothScroll()
    const reduce = useReducedMotion()
    const wrapRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const distance = useMotionValue(0)
    const [focus, setFocus] = useState<number[]>(() => evenly(allWork.length, 0.86))
    const [swipeFocus, setSwipeFocus] = useState<number[]>(() => evenly(allWork.length, 0.84))
    const [reach, setReach] = useState(Number.POSITIVE_INFINITY)
    const [current, setCurrent] = useState(0)
    const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] })
    const { scrollXProgress: swipeProgress } = useScroll({ container: trackRef })
    const { scrollY } = useScroll()
    const velocity = useVelocity(scrollY)
    const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 })
    const skewX = useTransform(smoothVelocity, [-3000, 0, 3000], reduce ? [0, 0, 0] : [3, 0, -3])
    const x = useTransform([scrollYProgress, distance], ([value, span]) => -(value as number) * (span as number))
    const barScale = useTransform(scrollYProgress, [0, 1], [0, 1])

    /* The pointer leans the stage: the backdrop name and the glow drift against it. */
    const pointerX = useSpring(0, { stiffness: 50, damping: 18 })
    const pointerY = useSpring(0, { stiffness: 50, damping: 18 })
    const wordDrift = useTransform(scrollYProgress, [0, 1], ['4%', '-22%'])
    const wordPointer = useTransform(pointerX, [-1, 1], [50, -50])
    const glowX = useTransform(pointerX, [-1, 1], [-120, 120])
    const glowY = useTransform(pointerY, [-1, 1], [-70, 70])

    const range = desktop
        ? (focus.length > 1 ? focus[1] - focus[0] : 0.25)
        : (swipeFocus.length > 1 ? swipeFocus[1] - swipeFocus[0] : 0.2)
    const active = allWork[current] ?? allWork[0]
    const activeAccent = accentOf(active)

    useEffect(() => {
        if (!desktop) {
            distance.set(0)

            const measureSwipe = () => {
                const track = trackRef.current

                if (!track) return

                const span = track.scrollWidth - track.clientWidth
                const inset = Number.parseFloat(getComputedStyle(track).paddingLeft) || 0
                const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-swipe-card]'))

                if (span > 0 && cards.length) {
                    setReach((track.clientWidth * 1.1) / span)
                    setSwipeFocus(cards.map(card => Math.min(1, Math.max(0, (card.offsetLeft - inset) / span))))
                }
            }

            measureSwipe()
            window.addEventListener('resize', measureSwipe)

            return () => window.removeEventListener('resize', measureSwipe)
        }

        const measure = () => {
            const track = trackRef.current

            if (!track) return

            const span = Math.max(0, track.scrollWidth - window.innerWidth)
            const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-gallery-card]'))

            distance.set(span)

            if (span > 0 && cards.length) {
                /* Half the screen plus half a card, with a tenth of a card to spare for the tilt and skew. */
                setReach((window.innerWidth / 2 + cards[0].offsetWidth * 0.6) / span)
                setFocus(cards.map(card => {
                    const centre = card.offsetLeft + card.offsetWidth / 2

                    return Math.min(1, Math.max(0, (centre - window.innerWidth / 2) / span))
                }))
            }
        }

        measure()
        window.addEventListener('resize', measure)

        return () => window.removeEventListener('resize', measure)
    }, [desktop, distance])

    useMotionValueEvent(swipeProgress, 'change', value => {
        if (desktop) return

        let nearest = 0

        swipeFocus.forEach((point, index) => {
            if (Math.abs(point - value) < Math.abs(swipeFocus[nearest] - value)) nearest = index
        })

        setCurrent(nearest)
    })

    useMotionValueEvent(scrollYProgress, 'change', value => {
        if (!desktop) return

        let nearest = 0

        focus.forEach((point, index) => {
            if (Math.abs(point - value) < Math.abs(focus[nearest] - value)) nearest = index
        })

        setCurrent(nearest)
    })

    const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse' || reduce) return

        const rect = event.currentTarget.getBoundingClientRect()

        pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
        pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
    }

    const resetPointer = () => {
        pointerX.set(0)
        pointerY.set(0)
    }

    /* Jump the pinned section to the scroll position where a project sits in focus. */
    const goTo = (index: number) => {
        const wrap = wrapRef.current

        if (!wrap) return

        const top = wrap.getBoundingClientRect().top + window.scrollY
        const span = wrap.offsetHeight - window.innerHeight

        scrollToTarget(lenis, top + (focus[index] ?? 0) * span)
    }

    return (
        <div ref={wrapRef} className='relative mt-16 md:mt-24 lg:mt-10 lg:h-[480vh]'>
            <div
                className='relative lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:overflow-hidden'
                onPointerMove={handlePointer}
                onPointerLeave={resetPointer}
            >
                <motion.div aria-hidden className='pointer-events-none absolute inset-0 will-change-transform' style={{ x: glowX, y: glowY }}>
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={active.slug}
                            className='absolute inset-[-10%]'
                            style={{ background: `radial-gradient(55% 50% at 50% 48%, rgb(${activeAccent} / 0.24), transparent 70%)` }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.4, ease: EASE_OUT }}
                        />
                    </AnimatePresence>
                </motion.div>

                <div aria-hidden className='blueprint-grid edge-fade-radial pointer-events-none absolute inset-0 hidden opacity-40 lg:block' />

                <motion.div
                    aria-hidden
                    className='pointer-events-none absolute inset-x-0 top-[9%] hidden lg:block will-change-transform'
                    style={{ x: wordDrift }}
                >
                    <motion.div className='will-change-transform' style={{ x: wordPointer }}>
                        <AnimatePresence mode='popLayout' initial={false}>
                            <motion.span
                                key={active.slug}
                                /* DXL CHANGE: naya font (sirf ye ek line) */ className='type-outline block select-none whitespace-nowrap pl-[6vw] font-heading text-[17vw] font-semibold uppercase leading-[0.85] tracking-[-0.06em] [--outline-width:1px]'
                                style={{ ['--outline-color' as string]: `rgb(${activeAccent} / 0.16)` }}
                                initial={{ y: '40%', opacity: 0, filter: 'blur(8px)' }}
                                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                                exit={{ y: '-40%', opacity: 0, filter: 'blur(8px)' }}
                                transition={{ duration: 1, ease: EASE_OUT }}
                            >
                                {active.name}
                            </motion.span>
                        </AnimatePresence>
                    </motion.div>
                </motion.div>

                <div className='shell relative z-10 hidden items-center justify-between pb-6 lg:flex'>
                    <p className='flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ash'>
                        <span className='relative block h-px w-12 overflow-hidden bg-bone/15'>
                            <span className='absolute inset-0 origin-left animate-build-x bg-ignition' />
                        </span>
                        Keep scrolling to explore
                        <ArrowRight aria-hidden className='size-4 text-ignition' />
                    </p>

                    <div className='relative h-4 min-w-48 overflow-hidden text-center font-mono text-[11px] uppercase tracking-[0.22em] text-bone/80'>
                        <AnimatePresence mode='popLayout' initial={false}>
                            <motion.p
                                key={active.slug}
                                initial={{ y: '100%', opacity: 0 }}
                                animate={{ y: '0%', opacity: 1 }}
                                exit={{ y: '-100%', opacity: 0 }}
                                transition={{ duration: 0.6, ease: EASE_OUT }}
                            >
                                {active.sector}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    <RollingCounter value={current} total={allWork.length} />
                </div>

                <div className='relative'>
                    <div aria-hidden className='pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[5vw] bg-linear-to-r from-void to-transparent lg:block' />
                    <div aria-hidden className='pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[5vw] bg-linear-to-l from-void to-transparent lg:block' />
                    <motion.div
                        ref={trackRef}
                        data-lenis-prevent-touch
                        className='no-scrollbar shell relative flex max-lg:snap-x max-lg:snap-mandatory max-lg:gap-4 max-lg:overflow-x-auto max-lg:scroll-pl-[clamp(1.25rem,4vw,3rem)] max-lg:pb-2 max-lg:pt-2 lg:w-max lg:max-w-none lg:flex-row lg:items-center lg:gap-[7vw] lg:pb-4 lg:pl-[calc(50vw-min(23vw,350px,calc((100svh-400px)*0.75)))] lg:pr-[10vw] lg:pt-[6vh] will-change-transform'
                        style={desktop ? { x, skewX } : undefined}
                    >
                        {allWork.map(study => (
                            <GalleryPanel
                                key={study.slug}
                                study={study}
                                progress={desktop ? scrollYProgress : swipeProgress}
                                focus={(desktop ? focus : swipeFocus)[allWork.indexOf(study)] ?? 0}
                                range={range}
                                reach={reach}
                                desktop={desktop}
                            />
                        ))}

                        <div data-pausable className='flex shrink-0 flex-col items-start justify-center gap-8 border-l border-border pl-6 max-lg:w-[84vw] max-lg:max-w-[520px] max-lg:snap-start lg:w-[min(34vw,460px)] lg:pl-12'>
                            <Asterisk className='size-12 animate-spin-slow text-ignition' />
                            <SplitReveal
                                as='h3'
                                text={"Your brief,\nnext."}
                                accents={{ next: 'text-ignition' }}
                                className='text-[clamp(2.6rem,4.6vw,4.6rem)] font-semibold leading-[0.92] tracking-[-0.05em]'
                            />
                            <p className='max-w-sm leading-relaxed text-bone/65'>
                                DXL Academy and Mandarin Kitchen in Karachi, Lanka Coffee in the Netherlands, Axelerate in Dubai and the PGBX gold app. The next launch could be yours, scoped and quoted after a short call.
                            </p>
                            <ButtonLink href='/contact' size='lg' magnetic>
                                Start a project
                            </ButtonLink>
                        </div>
                    </motion.div>
                </div>

                <div className='shell relative mt-8 flex items-center gap-5 lg:hidden'>
                    <RollingCounter value={current} total={allWork.length} />
                    <div className='relative h-px flex-1 bg-bone/15'>
                        <motion.span className='absolute inset-0 origin-left bg-ignition' style={{ scaleX: swipeProgress }} />
                    </div>
                    <p className='flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ash'>
                        Swipe
                        <ArrowRight aria-hidden className='size-4 animate-nudge text-ignition' />
                    </p>
                </div>

                <div className='shell relative z-10 mt-6 hidden lg:block'>
                    <div className='relative h-px w-full bg-bone/15'>
                        <motion.span className='absolute inset-0 origin-left bg-ignition' style={{ scaleX: barScale }} />
                        {focus.map((point, index) => (
                            <span
                                key={allWork[index]?.slug ?? index}
                                aria-hidden
                                className={cn(
                                    'absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border transition-colors duration-500',
                                    index <= current ? 'border-ignition bg-ignition' : 'border-bone/30 bg-void'
                                )}
                                style={{ left: `${point * 100}%` }}
                            />
                        ))}
                    </div>

                    <nav aria-label='Projects' className='mt-4 flex justify-between gap-4'>
                        {allWork.map((study, index) => (
                            <button
                                key={study.slug}
                                type='button'
                                onClick={() => goTo(index)}
                                aria-current={index === current ? 'true' : undefined}
                                className={cn(
                                    'group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-500',
                                    index === current ? 'text-bone' : 'text-ash hover:text-bone'
                                )}
                            >
                                {study.name}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        </div>
    )
}
