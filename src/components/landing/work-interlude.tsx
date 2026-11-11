import type { CSSProperties, FC, ReactNode } from 'react'
import type { MotionStyle, MotionValue } from 'motion/react'
import type { WorkStudy } from '@/types'

import Image from 'next/image'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { XMarkOutline } from '@/components/generals/logo'
import { PhoneFrame } from '@/components/landing/device-frames'
import { getShowcaseGlow, getShowcaseInterlude } from '@/components/landing/work-live'

import {
    motion,
    useMotionTemplate,
    useScroll,
    useTransform
} from 'motion/react'

type Interlude = NonNullable<ReturnType<typeof getShowcaseInterlude>>

/* How the letters of the incoming name arrive: rising or dropping out of a mask, flying in from scattered points, closing up from wide spacing, or shrinking down from huge. */
type LetterMode = 'rise' | 'drop' | 'converge' | 'spread' | 'zoom'

interface ProjectInterludeProps {
    from: WorkStudy
    to: WorkStudy
    total: number
    /* Which scene plays. Every transition on the page gets its own, so no two in a row look alike. */
    variant: number
}

interface SceneProps {
    progress: MotionValue<number>
    to: WorkStudy
    interlude: Interlude
}

/* Fixed scatter factors so the server and the browser render the same starting points. */
const SCATTER = [-1, 0.55, -0.35, 0.9, -0.75, 0.25, 0.8, -0.15, 0.6, -0.9, 0.4, -0.5]

const cardWidth = (interlude: Interlude): string => interlude.kind === 'app'
    ? 'w-[min(46vw,14rem)] lg:w-[15rem]'
    : 'w-[min(86vw,60rem)] lg:w-[min(58vw,60rem)]'

const coverPosition = (interlude: Interlude): string => interlude.cover.position ?? (interlude.kind === 'site' ? '50% 0%' : '50% 50%')

interface LetterProps {
    char: string
    index: number
    count: number
    mode: LetterMode
    progress: MotionValue<number>
    range: [number, number]
}

const Letter: FC<LetterProps> = ({ char, index, count, mode, progress, range }): ReactNode => {
    const scatter = SCATTER[index % SCATTER.length]
    const masked = mode === 'rise' || mode === 'drop'
    const yFrom = mode === 'rise' ? '110%' : mode === 'drop' ? '-110%' : '0%'
    const xFrom = mode === 'converge' ? scatter * 240 : mode === 'spread' ? (index - (count - 1) / 2) * 28 : 0
    const rotateFrom = mode === 'rise' ? 14 : mode === 'drop' ? -12 : mode === 'converge' ? scatter * 45 : 0

    const y = useTransform(progress, range, [yFrom, '0%'])
    const x = useTransform(progress, range, [xFrom, 0])
    const rotate = useTransform(progress, range, [rotateFrom, 0])
    const scale = useTransform(progress, range, [mode === 'zoom' ? 2.6 : 1, 1])
    const opacity = useTransform(progress, range, [masked ? 1 : 0, 1])

    const letter = (
        <motion.span className='inline-block origin-bottom-left' style={{ y, x, rotate, scale, opacity }}>
            {char}
        </motion.span>
    )

    if (!masked) return letter

    return (
        <span className='inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom'>
            {letter}
        </span>
    )
}

interface NameBlockProps {
    to: WorkStudy
    progress: MotionValue<number>
    mode: LetterMode
}

/* The incoming project's name and sector, bottom left, arriving letter by letter in the scene's own way. */
const NameBlock: FC<NameBlockProps> = ({ to, progress, mode }): ReactNode => {
    const sector = useTransform(progress, [0.62, 0.74], [0, 1])
    const words = to.name.split(' ')
    const count = to.name.replace(/ /g, '').length
    let letterIndex = 0

    return (
        <div className='shell absolute inset-x-0 bottom-[9%] z-20 lg:bottom-[8%]'>
            <p aria-hidden /* DXL CHANGE: naya font (sirf ye ek line) */ className='font-heading text-[clamp(2.8rem,9vw,9rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-bone'>
                {words.map((word, wordIndex) => (
                    <span key={`${word}-${wordIndex}`} className='mr-[0.22em] inline-block whitespace-nowrap last:mr-0'>
                        {word.split('').map(char => {
                            const index = letterIndex
                            const start = 0.5 + (index / Math.max(count, 1)) * 0.16
                            letterIndex += 1

                            return (
                                <Letter
                                    key={index}
                                    char={char}
                                    index={index}
                                    count={count}
                                    mode={mode}
                                    progress={progress}
                                    range={[start, Math.min(start + 0.14, 0.86)]}
                                />
                            )
                        })}
                    </span>
                ))}
            </p>
            <motion.p
                aria-hidden
                className='mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-(--to-ice)'
                style={{ opacity: sector }}
            >
                {to.sector}
                {' / '}
                {to.location}
            </motion.p>
        </div>
    )
}

interface CoverCardProps {
    interlude: Interlude
    imageStyle?: MotionStyle
}

/* The incoming project's main screen: a chamfered frame for sites and brands, a phone for apps. */
const CoverCard: FC<CoverCardProps> = ({ interlude, imageStyle }): ReactNode => {
    const { cover } = interlude

    if (interlude.kind === 'app') return <PhoneFrame src={cover.src} alt={cover.alt} sizes='15rem' />

    return (
        <div className='chamfer relative aspect-[16/10] overflow-hidden bg-(--to-tile) shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)] [--chamfer:22px] md:[--chamfer:30px]'>
            <motion.div className='absolute inset-0 will-change-transform' style={imageStyle}>
                <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes='(min-width: 1024px) 58vw, 86vw'
                    className='object-cover'
                    style={{ objectPosition: coverPosition(interlude) }}
                />
            </motion.div>
            <div aria-hidden className='absolute inset-x-[14%] top-0 h-px bg-linear-to-r from-transparent via-(--to-ice)/80 to-transparent' />
            <div aria-hidden className='absolute inset-0 bg-linear-to-t from-(--to-deep)/85 via-transparent to-transparent' />
        </div>
    )
}

// DXL CHANGE: naya font (sirf agli ek line)
const OUTLINE_ROW = 'type-outline font-heading whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.05em] [--outline-width:1.5px] will-change-transform'

/* Scene one, iris: the colour opens from a circle, the name streams past in two counter rows behind a turning X, the cover rises out of a 3D tilt. */
const IrisScene: FC<SceneProps> = ({ progress, to, interlude }): ReactNode => {
    const radius = useTransform(progress, [0.18, 0.46, 0.78], [0, 26, 95])
    const reveal = useMotionTemplate`circle(${radius}% at 50% 58%)`
    const markRotate = useTransform(progress, [0, 1], [-35, 95])
    const markScale = useTransform(progress, [0.25, 1], [0.55, 1.2])
    const rowsOpacity = useTransform(progress, [0.32, 0.5], [0, 1])
    const rowA = useTransform(progress, [0.2, 1], ['12%', '-38%'])
    const rowB = useTransform(progress, [0.2, 1], ['-42%', '8%'])
    const cardY = useTransform(progress, [0.3, 0.72], ['62vh', '0vh'])
    const cardScale = useTransform(progress, [0.3, 0.72, 1], [0.5, 1, 1.08])
    const cardRotateX = useTransform(progress, [0.3, 0.72], [34, 0])
    const cardRotate = useTransform(progress, [0.3, 0.72], [-4, 0])
    const imageScale = useTransform(progress, [0.3, 1], [1.45, 1])
    const row = `${to.name} / `

    return (
        <>
            <motion.div aria-hidden className='absolute inset-0 bg-(--to-deep)' style={{ clipPath: reveal, WebkitClipPath: reveal }}>
                <div className='absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_58%,rgb(var(--to-glow)/0.55),transparent_72%)]' />
                <div className='blueprint-grid edge-fade-radial absolute inset-0 opacity-50' />
            </motion.div>

            <motion.div
                aria-hidden
                className='absolute left-1/2 top-[58%] w-[120vmin] -translate-x-1/2 -translate-y-1/2 text-[rgb(var(--to-glow)/0.28)] will-change-transform'
                style={{ rotate: markRotate, scale: markScale }}
            >
                <XMarkOutline className='h-auto w-full' />
            </motion.div>

            <motion.div aria-hidden className='absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-[2vh]' style={{ opacity: rowsOpacity }}>
                <motion.p className={cn(OUTLINE_ROW, 'text-[clamp(4rem,15vw,15rem)] [--outline-color:rgb(var(--to-glow)/0.55)]')} style={{ x: rowA }}>
                    {row.repeat(3)}
                </motion.p>
                <motion.p className={cn(OUTLINE_ROW, 'text-[clamp(4rem,15vw,15rem)] [--outline-color:rgb(255_255_255/0.12)]')} style={{ x: rowB }}>
                    {row.repeat(3)}
                </motion.p>
            </motion.div>

            <div className='absolute inset-0 flex items-center justify-center [perspective:1600px]'>
                <motion.div
                    className={cn('relative -mt-[8vh] will-change-transform', cardWidth(interlude))}
                    style={{ y: cardY, scale: cardScale, rotateX: cardRotateX, rotate: cardRotate, transformOrigin: '50% 100%' }}
                >
                    <CoverCard interlude={interlude} imageStyle={{ scale: imageScale }} />
                </motion.div>
            </div>

            <NameBlock to={to} progress={progress} mode='rise' />
        </>
    )
}

const BLINDS = 8

const Blind: FC<{ index: number, progress: MotionValue<number> }> = ({ index, progress }): ReactNode => {
    const start = 0.16 + index * 0.035
    const scaleY = useTransform(progress, [start, start + 0.22], [0, 1])

    return (
        <motion.div
            className={cn('h-full flex-1 bg-(--to-deep) will-change-transform', index % 2 ? 'origin-bottom' : 'origin-top')}
            style={{ scaleY }}
        />
    )
}

/* Scene two, blinds: the colour drops in as alternating shutters, the number slides in from the left, the cover slides in from the right and unskews. */
const BlindsScene: FC<SceneProps> = ({ progress, to, interlude }): ReactNode => {
    const glow = useTransform(progress, [0.4, 0.65], [0, 1])
    const line = useTransform(progress, [0.35, 0.7], [0, 1])
    const rowX = useTransform(progress, [0.25, 1], ['6%', '-46%'])
    const rowOpacity = useTransform(progress, [0.35, 0.5], [0, 1])
    const cardX = useTransform(progress, [0.32, 0.74], ['75vw', '0vw'])
    const cardSkew = useTransform(progress, [0.32, 0.74], [-14, 0])
    const cardRotate = useTransform(progress, [0.32, 0.74, 1], [5, 0, -1.5])
    const imageX = useTransform(progress, [0.32, 0.9], ['-16%', '0%'])
    const imageScale = useTransform(progress, [0.32, 0.9], [1.25, 1.02])

    return (
        <>
            <div aria-hidden className='absolute inset-0 flex'>
                {Array.from({ length: BLINDS }, (_, index) => <Blind key={index} index={index} progress={progress} />)}
            </div>

            <motion.div aria-hidden className='absolute inset-0' style={{ opacity: glow }}>
                <div className='absolute inset-0 bg-[radial-gradient(55%_50%_at_70%_45%,rgb(var(--to-glow)/0.5),transparent_72%)]' />
                <div className='blueprint-grid edge-fade-radial absolute inset-0 opacity-40' />
            </motion.div>

            <motion.div aria-hidden className='absolute bottom-[14%] left-1/2 top-[14%] w-px origin-top bg-(--to-ice)/35 will-change-transform' style={{ scaleY: line }} />

            <motion.p
                aria-hidden
                className={cn(OUTLINE_ROW, 'absolute inset-x-0 top-[16%] text-[clamp(3rem,11vw,11rem)] [--outline-color:rgb(var(--to-glow)/0.5)]')}
                style={{ x: rowX, opacity: rowOpacity }}
            >
                {`${to.name} / `.repeat(4)}
            </motion.p>

            <div className='absolute inset-0 flex items-center justify-center'>
                <motion.div
                    className={cn('relative -mt-[6vh] will-change-transform', cardWidth(interlude))}
                    style={{ x: cardX, skewX: cardSkew, rotate: cardRotate }}
                >
                    <CoverCard interlude={interlude} imageStyle={{ x: imageX, scale: imageScale }} />
                </motion.div>
            </div>

            <NameBlock to={to} progress={progress} mode='spread' />
        </>
    )
}

/* Scene three, portal: a thin slit tears open into the full screen while the cover inside flies back from a close up, framed by four tracking corners. */
const PortalScene: FC<SceneProps> = ({ progress, to, interlude }): ReactNode => {
    const vertical = useTransform(progress, [0.18, 0.42, 0.74], [50, 24, 0])
    const horizontal = useTransform(progress, [0.18, 0.42, 0.74], [49.5, 30, 0])
    const opening = useMotionTemplate`inset(${vertical}% ${horizontal}% ${vertical}% ${horizontal}%)`
    const top = useTransform(vertical, value => `${value}%`)
    const side = useTransform(horizontal, value => `${value}%`)
    const corners = useTransform(progress, [0.2, 0.3, 0.68, 0.76], [0, 1, 1, 0])
    const zoom = useTransform(progress, [0.18, 0.86], [2.4, 1])
    const dim = useTransform(progress, [0.55, 0.85], [0, 0.4])

    return (
        <>
            <motion.div aria-hidden className='absolute inset-0 overflow-hidden bg-(--to-deep)' style={{ clipPath: opening, WebkitClipPath: opening }}>
                <div className='absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,rgb(var(--to-glow)/0.5),transparent_72%)]' />
                {interlude.kind === 'app'
                    ? (
                        <motion.div className='absolute inset-0 flex items-center justify-center will-change-transform' style={{ scale: zoom }}>
                            <div className='-mt-[10vh] w-[min(46vw,15rem)]'>
                                <PhoneFrame src={interlude.cover.src} alt='' sizes='15rem' />
                            </div>
                        </motion.div>
                    )
                    : (
                        <motion.div className='absolute inset-0 will-change-transform' style={{ scale: zoom }}>
                            <Image
                                src={interlude.cover.src}
                                alt=''
                                fill
                                sizes='100vw'
                                className='object-cover'
                                style={{ objectPosition: coverPosition(interlude) }}
                            />
                        </motion.div>
                    )}
                <motion.div className='absolute inset-0 bg-(--to-deep)' style={{ opacity: dim }} />
                <div className='absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-(--to-deep) to-transparent' />
            </motion.div>

            <motion.div aria-hidden className='absolute' style={{ top, bottom: top, left: side, right: side, opacity: corners }}>
                <span className='absolute -left-3 -top-3 size-6 border-l-2 border-t-2 border-(--to-ice)' />
                <span className='absolute -right-3 -top-3 size-6 border-r-2 border-t-2 border-(--to-ice)' />
                <span className='absolute -bottom-3 -left-3 size-6 border-b-2 border-l-2 border-(--to-ice)' />
                <span className='absolute -bottom-3 -right-3 size-6 border-b-2 border-r-2 border-(--to-ice)' />
            </motion.div>

            <NameBlock to={to} progress={progress} mode='zoom' />
        </>
    )
}

/* Scene four, page turn: the colour sweeps in on a diagonal, the name runs up and down the edges, the cover swings open like a door. */
const FlipScene: FC<SceneProps> = ({ progress, to, interlude }): ReactNode => {
    const edge = useTransform(progress, [0.16, 0.62], [-40, 140])
    const wipe = useMotionTemplate`polygon(0% 0%, ${edge}% 0%, calc(${edge}% - 40%) 100%, 0% 100%)`
    const columnA = useTransform(progress, [0.2, 1], ['18%', '-48%'])
    const columnB = useTransform(progress, [0.2, 1], ['-48%', '18%'])
    const columns = useTransform(progress, [0.35, 0.5], [0, 1])
    const cardRotateY = useTransform(progress, [0.3, 0.72, 1], [-82, 0, 7])
    const cardX = useTransform(progress, [0.3, 0.72], ['28vw', '0vw'])
    const imageX = useTransform(progress, [0.3, 0.9], ['14%', '0%'])
    const sheen = useTransform(progress, [0.62, 0.86], ['-120%', '120%'])
    const column = `${to.name} / `

    return (
        <>
            <motion.div aria-hidden className='absolute inset-0 bg-(--to-deep)' style={{ clipPath: wipe, WebkitClipPath: wipe }}>
                <div className='absolute inset-0 bg-[radial-gradient(60%_60%_at_35%_40%,rgb(var(--to-glow)/0.5),transparent_72%)]' />
                <div className='blueprint-grid edge-fade-radial absolute inset-0 opacity-40' />
            </motion.div>

            <motion.div aria-hidden className='absolute inset-y-0 left-[2vw] flex items-center' style={{ opacity: columns }}>
                <motion.p className={cn(OUTLINE_ROW, 'text-[clamp(3rem,9vw,9rem)] [--outline-color:rgb(var(--to-glow)/0.5)] [writing-mode:vertical-rl]')} style={{ y: columnA }}>
                    {column.repeat(3)}
                </motion.p>
            </motion.div>
            <motion.div aria-hidden className='absolute inset-y-0 right-[2vw] hidden items-center md:flex' style={{ opacity: columns }}>
                <motion.p className={cn(OUTLINE_ROW, 'text-[clamp(3rem,9vw,9rem)] [--outline-color:rgb(255_255_255/0.12)] [writing-mode:vertical-rl]')} style={{ y: columnB }}>
                    {column.repeat(3)}
                </motion.p>
            </motion.div>

            <div className='absolute inset-0 flex items-center justify-center'>
                <motion.div
                    className={cn('relative -mt-[8vh] will-change-transform', cardWidth(interlude))}
                    style={{ x: cardX, rotateY: cardRotateY, transformPerspective: 1600, transformOrigin: '0% 50%' }}
                >
                    <CoverCard interlude={interlude} imageStyle={{ x: imageX, scale: 1.18 }} />
                    <div aria-hidden className='pointer-events-none absolute inset-0 overflow-hidden'>
                        <motion.div
                            className='absolute inset-y-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent will-change-transform'
                            style={{ x: sheen }}
                        />
                    </div>
                </motion.div>
            </div>

            <NameBlock to={to} progress={progress} mode='drop' />
        </>
    )
}

const FRAMES = 6

const TunnelFrame: FC<{ index: number, progress: MotionValue<number> }> = ({ index, progress }): ReactNode => {
    const base = 0.12 + index * 0.3
    const scale = useTransform(progress, [0.15, 1], [base, base + 1.9])
    const opacity = useTransform(progress, [0.15, 0.3, 0.85, 1], [0, 0.7 - index * 0.09, 0.4, 0])

    return (
        <motion.div
            aria-hidden
            className='absolute left-1/2 top-[46%] aspect-[16/10] w-[78vw] -translate-x-1/2 -translate-y-1/2 border border-[rgb(var(--to-glow)/0.6)] will-change-transform'
            style={{ scale, opacity }}
        />
    )
}

/* Scene five, tunnel: frames rush past toward the visitor, the number falls in from in front, and the cover travels up from the far end. */
const TunnelScene: FC<SceneProps> = ({ progress, to, interlude }): ReactNode => {
    const backdrop = useTransform(progress, [0.12, 0.5], [0, 1])
    const markRotate = useTransform(progress, [0, 1], [0, 180])
    const cardScale = useTransform(progress, [0.28, 0.72, 1], [0.12, 1, 1.05])
    const cardOpacity = useTransform(progress, [0.28, 0.42], [0, 1])
    const cardRotate = useTransform(progress, [0.28, 0.72], [-10, 0])
    const imageScale = useTransform(progress, [0.28, 1], [1.5, 1])

    return (
        <>
            <motion.div aria-hidden className='absolute inset-0 bg-(--to-deep)' style={{ opacity: backdrop }}>
                <div className='absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_46%,rgb(var(--to-glow)/0.5),transparent_72%)]' />
            </motion.div>

            {Array.from({ length: FRAMES }, (_, index) => <TunnelFrame key={index} index={index} progress={progress} />)}

            <motion.div
                aria-hidden
                className='absolute left-1/2 top-[46%] w-[46vmin] -translate-x-1/2 -translate-y-1/2 text-[rgb(var(--to-glow)/0.35)] will-change-transform'
                style={{ rotate: markRotate, opacity: backdrop }}
            >
                <XMarkOutline className='h-auto w-full' />
            </motion.div>

            <div className='absolute inset-0 flex items-center justify-center'>
                <motion.div
                    className={cn('relative -mt-[8vh] will-change-transform', cardWidth(interlude))}
                    style={{ scale: cardScale, opacity: cardOpacity, rotate: cardRotate }}
                >
                    <CoverCard interlude={interlude} imageStyle={{ scale: imageScale }} />
                </motion.div>
            </div>

            <NameBlock to={to} progress={progress} mode='converge' />
        </>
    )
}

const SCENES: FC<SceneProps>[] = [IrisScene, BlindsScene, PortalScene, FlipScene, TunnelScene]

/*
 * The pinned chapter break between two projects on the work page. The leaving project's light
 * fades, then one of five scenes brings in the next project's colour, number, cover and name,
 * each with its own choreography, before everything hands over to the project's section.
 */
export const ProjectInterlude: FC<ProjectInterludeProps> = ({ from, to, total, variant }): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress: progress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
    const fromGlow = useTransform(progress, [0, 0.3], [1, 0])
    /*
     * The scenes are timed on their own clock. It starts the moment the interlude edges into view
     * and finishes just before the pin lets go, so the screen is never empty on the way in, and the
     * finished scene stays fully lit and scrolls away under the next project instead of fading to black.
     */
    const scene = useTransform(progress, [0.02, 0.9], [0.16, 0.88])
    const hud = useTransform(progress, [0.3, 0.42], [0, 1])
    const bar = useTransform(progress, [0.42, 0.95], [0, 1])

    const interlude = getShowcaseInterlude(to.slug)

    if (!interlude) return null

    const { theme } = interlude
    const Scene = SCENES[((variant % SCENES.length) + SCENES.length) % SCENES.length]

    return (
        <section
            ref={ref}
            aria-label={`Next project: ${to.name}`}
            className='theme-dark relative h-[190vh] lg:h-[240vh] motion-reduce:h-auto'
            style={{
                '--to-glow': theme.glow,
                '--to-ice': theme.ice,
                '--to-deep': theme.deep,
                '--to-tile': theme.tile,
                '--from-glow': getShowcaseGlow(from.slug) ?? '255 56 0'
            } as CSSProperties}
        >
            <div className='sticky top-0 flex h-svh items-center justify-center overflow-hidden motion-reduce:relative motion-reduce:h-[85svh]'>
                <motion.div
                    aria-hidden
                    className='absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_100%,rgb(var(--from-glow)/0.3),transparent_70%)]'
                    style={{ opacity: fromGlow }}
                />

                <div className='absolute inset-0'>
                    <Scene progress={scene} to={to} interlude={interlude} />

                    <motion.div
                        aria-hidden
                        className='shell absolute inset-x-0 top-24 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] md:top-28'
                        style={{ opacity: hud }}
                    >
                        <span className='flex items-center gap-2.5 text-(--to-ice)'>
                            <span className='relative flex size-2'>
                                <span className='absolute inset-0 animate-ping-soft rounded-full bg-ignition' />
                                <span className='relative size-2 rounded-full bg-ignition' />
                            </span>
                            Next project
                        </span>
                    </motion.div>

                    <motion.div aria-hidden className='shell absolute inset-x-0 bottom-[4%] z-20' style={{ opacity: hud }}>
                        <div className='h-px w-full bg-bone/10'>
                            <motion.div className='h-px origin-left bg-ignition will-change-transform' style={{ scaleX: bar }} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
