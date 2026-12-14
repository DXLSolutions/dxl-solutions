import type { FC, ReactNode } from 'react'
import type { ProcessStep } from '@/types'

import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion/reveal'
import { SplitReveal } from '@/components/motion/split-reveal'
import { ButtonLink } from '@/components/generals/button-link'
import { XMarkOutline } from '@/components/generals/logo'

import {
    useEffect,
    useRef,
    useState
} from 'react'

import {
    motion,
    useMotionValue,
    useMotionValueEvent,
    useScroll,
    useSpring,
    useTransform
} from 'motion/react'

import {
    SectionHeading,
    SectionLabel
} from '@/components/generals/section-heading'

interface ProcessRailProps {
    steps: ProcessStep[]
    index?: string
    label?: string
    title?: string
    intro?: string
}

const SHELL_PAD = 'calc(max((100vw - 1440px) / 2, 0px) + clamp(1.25rem, 4vw, 3rem))'

const pad = (value: number): string => String(value).padStart(2, '0')

/* Desktop: the section pins while the stages travel sideways along a burning rail. */
const HorizontalProcess: FC<Required<Omit<ProcessRailProps, 'intro'>> & { intro?: string }> = ({ steps, index, label, title, intro }): ReactNode => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const distance = useMotionValue(0)
    const [height, setHeight] = useState<number | null>(null)
    const [active, setActive] = useState(0)
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
    const x = useTransform([scrollYProgress, distance], ([progress, travel]: number[]) => -progress * travel)
    const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
    const cometLeft = useTransform(fill, value => `${value * 100}%`)

    useMotionValueEvent(scrollYProgress, 'change', value => {
        setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length * 0.999 + 0.15))))
    })

    useEffect(() => {
        const track = trackRef.current

        if (!track) return

        const measure = () => {
            const travel = Math.max(track.scrollWidth - window.innerWidth, 0)

            distance.set(travel)
            setHeight(travel + window.innerHeight)
        }

        measure()

        const observer = new ResizeObserver(measure)

        observer.observe(track)
        window.addEventListener('resize', measure)

        return () => {
            observer.disconnect()
            window.removeEventListener('resize', measure)
        }
    }, [distance])

    return (
        <div
            ref={sectionRef}
            className='relative hidden lg:block'
            style={{ height: height ? `${height}px` : '320vh' }}
        >
            <div className='sticky top-0 flex h-svh flex-col justify-center overflow-hidden'>
                <div aria-hidden className='blueprint-grid pointer-events-none absolute inset-0 opacity-60' />

                <div className='shell relative grid grid-cols-12 items-end gap-10'>
                    <div className='col-span-8'>
                        <Reveal y={16}>
                            <SectionLabel label={label} index={index} />
                        </Reveal>
                        <SplitReveal
                            as='h2'
                            text={title}
                            className='mt-6 text-[clamp(2.4rem,4.8vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.045em]'
                        />
                    </div>

                    {intro && (
                        <Reveal delay={0.2} className='col-span-4 pb-2'>
                            <p className='text-lg leading-relaxed text-bone/65'>
                                {intro}
                            </p>
                        </Reveal>
                    )}
                </div>

                <motion.div
                    ref={trackRef}
                    className='relative mt-12 flex w-max gap-5 will-change-transform'
                    style={{ x, paddingLeft: SHELL_PAD, paddingRight: SHELL_PAD }}
                >
                    {steps.map((step, stepIndex) => {
                        const isActive = stepIndex === active
                        const isDone = stepIndex < active

                        return (
                            <article
                                key={step.title}
                                className={cn(
                                    'relative flex h-[44svh] min-h-[330px] w-[clamp(340px,33vw,500px)] shrink-0 flex-col justify-between overflow-hidden border p-8 transition-colors duration-700 xl:p-10',
                                    isActive ? 'border-ignition bg-graphite' : 'border-border bg-void/70'
                                )}
                            >
                                <div className='flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]'>
                                    <span className='text-ash'>
                                        Stage {pad(stepIndex + 1)}
                                    </span>
                                    <span className={cn('flex items-center gap-2 transition-colors duration-500', isActive ? 'text-ignition' : isDone ? 'text-bone/70' : 'text-ash/70')}>
                                        <span className={cn('size-1.5 rounded-full', isActive ? 'animate-blink bg-ignition' : isDone ? 'bg-bone/70' : 'bg-ash/50')} />
                                        {isActive ? 'In progress' : isDone ? 'Complete' : 'Queued'}
                                    </span>
                                </div>

                                <span
                                    aria-hidden
                                    className={cn(
                                        'pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 font-mono text-[11rem] font-extrabold leading-none tracking-[-0.06em] transition-all duration-700 xl:text-[13rem]',
                                        isActive ? 'text-ignition' : 'type-outline [--outline-color:rgb(244_238_229/0.18)] [--outline-width:1px]'
                                    )}
                                >
                                    {pad(stepIndex + 1)}
                                </span>

                                <div className='relative max-w-[30ch]'>
                                    <h3 className='text-[clamp(2rem,3vw,3rem)] font-semibold leading-none tracking-[-0.04em]'>
                                        {step.title}
                                    </h3>
                                    <p className='mt-4 leading-relaxed text-bone/70'>
                                        {step.text}
                                    </p>
                                </div>
                            </article>
                        )
                    })}

                    <article className='relative flex h-[44svh] min-h-[330px] w-[clamp(320px,28vw,420px)] shrink-0 flex-col justify-between overflow-hidden bg-ignition p-8 text-void xl:p-10 on-ignition'>
                        <XMarkOutline aria-hidden className='pointer-events-none absolute -right-16 -top-16 w-72 text-void/25' />
                        <p className='relative font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-void/75'>
                            Stay in orbit
                        </p>
                        <div className='relative'>
                            <p /* DXL CHANGE: naya font (sirf ye ek line) */ className='font-heading text-[clamp(1.8rem,2.6vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]'>
                                Launch is where the real work starts.
                            </p>
                            <div className='mt-6'>
                                <ButtonLink href='/contact' variant='dark' size='md'>
                                    Start a project
                                </ButtonLink>
                            </div>
                        </div>
                    </article>
                </motion.div>

                <div className='shell relative mt-12'>
                    <div className='relative h-px w-full bg-border'>
                        <motion.span
                            aria-hidden
                            className='absolute inset-y-0 left-0 w-full origin-left bg-ignition'
                            style={{ scaleX: fill }}
                        />
                        <motion.span
                            aria-hidden
                            className='absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ignition shadow-[0_0_24px_6px_rgba(255,56,0,0.55)]'
                            style={{ left: cometLeft }}
                        />
                    </div>

                    <ol className='mt-4 grid font-mono text-[11px] uppercase tracking-[0.2em]' style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
                        {steps.map((step, stepIndex) => (
                            <li key={step.title} className={cn('transition-colors duration-500', stepIndex <= active ? 'text-bone' : 'text-ash/70')}>
                                {pad(stepIndex + 1)} {step.title}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    )
}

/* Phones and tablets: a vertical flight path that fills as you scroll. */
const VerticalProcess: FC<Required<Omit<ProcessRailProps, 'intro'>> & { intro?: string }> = ({ steps, index, label, title, intro }): ReactNode => {
    const listRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.75', 'end 0.55'] })
    const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

    return (
        <div className='py-28 md:py-44 lg:hidden'>
            <div className='shell'>
                <SectionHeading index={index} label={label} title={title} intro={intro} />

                <div ref={listRef} className='relative mt-14'>
                    <span aria-hidden className='absolute left-[11px] top-0 h-full w-px bg-border' />
                    <motion.span
                        aria-hidden
                        className='absolute left-[11px] top-0 h-full w-px origin-top bg-ignition'
                        style={{ scaleY }}
                    />

                    <ol className='flex flex-col gap-12'>
                        {steps.map((step, stepIndex) => (
                            <Reveal key={step.title} as='li' className='relative pl-12'>
                                <span className='absolute left-0 top-0.5 flex size-6 items-center justify-center border border-ignition bg-void font-mono text-[10px] font-semibold text-ignition'>
                                    {stepIndex + 1}
                                </span>
                                <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                    Stage {pad(stepIndex + 1)}
                                </p>
                                <h3 className='mt-2 text-3xl font-semibold tracking-[-0.03em]'>
                                    {step.title}
                                </h3>
                                <p className='mt-3 max-w-prose leading-relaxed text-bone/65'>
                                    {step.text}
                                </p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    )
}

export const ProcessRail: FC<ProcessRailProps> = ({
    steps,
    index = '02',
    label = "How we work",
    title = "Discover, design, build, grow.",
    intro
}): ReactNode => {
    return (
        <section id='process' className='relative'>
            <HorizontalProcess steps={steps} index={index} label={label} title={title} intro={intro} />
            <VerticalProcess steps={steps} index={index} label={label} title={title} intro={intro} />
        </section>
    )
}
