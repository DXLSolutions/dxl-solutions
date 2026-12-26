// DXL CHANGE: ArrowUpRight aur projectLabel ki 2 import lines yahan se hatayi (kuch add nahi hua)
import type { CSSProperties, FC, ReactNode } from 'react'
import type { MotionValue } from 'motion/react'
import type { WorkStudy } from '@/types'

import Image from 'next/image'
import { memo, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { EASE_IN_OUT } from '@/lib/motion'
import { Tilt } from '@/components/motion/tilt'
import { RollText } from '@/components/motion/roll-text'
import { PointerGlow } from '@/components/motion/pointer-glow'
import { TransitionLink } from '@/components/motion/page-transition'
import { StudyMockup } from '@/components/landing/work-mockups'
import { BrowserFrame, PhoneFrame } from '@/components/landing/device-frames'
import { getShowcaseGlow } from '@/components/landing/work-live'

import {
    motion,
    useInView,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useTransform
} from 'motion/react'

interface GalleryPanelProps {
    study: WorkStudy
    progress: MotionValue<number>
    focus: number
    range: number
    /* How far from focus, in track progress, a panel is certain to be off screen. */
    reach: number
    desktop: boolean
}

const toRgb = (hex: string): [number, number, number] => {
    const value = hex.replace('#', '')
    const full = value.length === 3 ? value.split('').map(char => char + char).join('') : value
    const number = Number.parseInt(full, 16)

    return [(number >> 16) & 255, (number >> 8) & 255, number & 255]
}

/* The colour a project glows with: its showcase colour, else the most vivid swatch in its palette. */
export const accentOf = (study: WorkStudy): string => {
    const glow = getShowcaseGlow(study.slug)

    if (glow) return glow

    const score = ([r, g, b]: [number, number, number]) => Math.max(r, g, b) - Math.min(r, g, b) + Math.max(r, g, b) * 0.4
    const best = study.palette.map(swatch => toRgb(swatch.hex)).reduce((top, rgb) => (score(rgb) > score(top) ? rgb : top), [255, 56, 0])

    return best.join(' ')
}

/*
 * One project on the home gallery, built in layers that each travel at their own speed as the
 * track moves: the photo drifting inside its frame, and a floating
 * screen in front. The project in focus opens to full colour and full size, its name rises out of
 * a mask; the ones beside it close in, desaturate and turn toward the middle.
 *
 * Panels off screen cost nothing: their distance stops at `reach`, so no style is written until they
 * come back, their artwork is not painted, and memo keeps a project change from rendering them again.
 */
const Panel: FC<GalleryPanelProps> = ({ study, progress, focus, range, reach, desktop }): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const reduce = useReducedMotion()
    const inView = useInView(ref, { margin: '0px -15% 0px -15%', amount: 0.6 })
    const focusValue = useMotionValue(focus)
    const r = Math.max(range, 0.0001)
    /* Never shorter than the distance at which the curtain opens (1.35 ranges, below). */
    const limit = Math.max(reach, r * 1.4)
    const delta = useTransform([progress, focusValue], ([value, target]) => {
        return Math.min(limit, Math.max(-limit, (value as number) - (target as number)))
    })
    const k = reduce ? 0 : 1
    const accent = accentOf(study)

    useEffect(() => {
        focusValue.set(focus)
    }, [focus, focusValue])

    /*
     * The curtain opens once the panel nears focus, read from the track position itself. An in-view
     * observer missed panels that were turning, scaling and sliding at the same time, leaving them blank.
     */
    const [revealed, setRevealed] = useState(false)
    const revealIfNear = (value: number) => {
        if (Math.abs(value) < r * 1.35) setRevealed(true)
    }

    useMotionValueEvent(delta, 'change', revealIfNear)

    useEffect(() => {
        if (Math.abs(delta.get()) < r * 1.35) setRevealed(true)
    }, [delta, focus, r])

    /* Layer speeds: the photo lags behind the frame, the floating screen runs ahead, the index drifts slowest. */
    const imageX = useTransform(delta, [-2 * r, 2 * r], [`${-12 * k}%`, `${12 * k}%`])
    const imageScale = useTransform(delta, [-r, 0, r], [1 + 0.16 * k, 1.04, 1 + 0.16 * k])
    const shotX = useTransform(delta, [-2 * r, 2 * r], [`${70 * k}%`, `${-70 * k}%`])
    const shotY = useTransform(delta, [-r, 0, r], [`${18 * k}%`, '0%', `${18 * k}%`])
    const shotRotate = useTransform(delta, [-r, 0, r], [10 * k, -3 * k, -14 * k])
    const phoneX = useTransform(delta, [-2 * r, 2 * r], [`${110 * k}%`, `${-110 * k}%`])
    const browserX = useTransform(delta, [-2 * r, 2 * r], [`${18 * k}%`, `${-18 * k}%`])

    /* Focus: size, depth, turn, the frame closing in and the colour draining away from the middle. */
    const scale = useTransform(delta, [-r, 0, r], desktop ? [0.86, 1, 0.86] : [0.92, 1, 0.92])
    const lift = useTransform(delta, [-r, 0, r], desktop ? [70 * k, 0, 70 * k] : [0, 0, 0])
    const rotateY = useTransform(delta, [-r, 0, r], desktop ? [16 * k, 0, -16 * k] : [0, 0, 0])
    const fade = useTransform(delta, [-r, 0, r], desktop ? [1, 1, 1] : [0.5, 1, 0.5])
    const clipPath = useTransform(delta, value => {
        if (!desktop) return 'inset(0% 0% 0% 0%)'

        const t = Math.min(1, Math.abs(value) / r)

        return `inset(${t * 9}% ${t * 4}% ${t * 9}% ${t * 4}%)`
    })
    const filter = useTransform(delta, value => {
        const t = Math.min(1, Math.abs(value) / r)

        return `grayscale(${t * 0.85}) brightness(${1 - t * 0.38})`
    })
    const nameY = useTransform(delta, [-r * 0.55, 0, r * 0.55], desktop && !reduce ? ['110%', '0%', '110%'] : ['0%', '0%', '0%'])
    const textFade = useTransform(delta, [-r, 0, r], [0.35, 1, 0.35])

    const style = { '--accent': accent } as CSSProperties

    return (
        <motion.article
            ref={ref}
            data-gallery-card={desktop ? '' : undefined}
            data-swipe-card={desktop ? undefined : ''}
            data-pausable
            data-view={inView ? 'on' : 'off'}
            className={cn(
                'group/view relative shrink-0',
                desktop ? 'w-[min(46vw,700px,calc((100svh-400px)*1.5))]' : 'w-[84vw] max-w-[520px] snap-start'
            )}
            style={{ ...style, scale, y: lift, rotateY, opacity: fade, transformPerspective: 1800 }}
        >
            <TransitionLink
                href={`/work#${study.slug}`}
                data-cursor='View project'
                className='group relative block'
            >
                <Tilt className='relative z-10 group-data-[offscreen]/view:invisible' max={desktop ? 4 : 0} glare={desktop}>
                    <div className='chamfer relative aspect-[3/2] [--chamfer:22px]'>
                        <motion.div className='absolute inset-0 overflow-hidden bg-graphite' style={{ clipPath }}>
                            <motion.div
                                className='absolute inset-0 overflow-hidden'
                                initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
                                animate={{ clipPath: revealed ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 0% 100%)' }}
                                transition={{ duration: reduce ? 0 : 1.5, ease: EASE_IN_OUT }}
                            >
                                <motion.div className='absolute inset-0 [will-change:filter]' style={{ filter }}>
                                    {study.screens && (
                                        <div className='absolute inset-0 bg-[radial-gradient(85%_75%_at_50%_0%,rgb(var(--accent)/0.6),#03120a_78%)]'>
                                            <div aria-hidden className='blueprint-grid edge-fade-radial absolute inset-0 opacity-30' />
                                            <motion.div className='absolute bottom-[-26%] left-[20%] w-[21%] will-change-transform' style={{ x: imageX }}>
                                                <div className='-rotate-[8deg] transition-[translate,rotate] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-3 group-hover:-rotate-[12deg] max-lg:group-data-[view=on]/view:-translate-x-3'>
                                                    <PhoneFrame src={study.screens.left} alt='' sizes='(min-width: 1024px) 10vw, 18vw' />
                                                </div>
                                            </motion.div>
                                            <motion.div className='absolute bottom-[-26%] right-[20%] w-[21%] will-change-transform' style={{ x: imageX }}>
                                                <div className='rotate-[8deg] transition-[translate,rotate] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:rotate-[12deg] max-lg:group-data-[view=on]/view:translate-x-3'>
                                                    <PhoneFrame src={study.screens.right} alt='' sizes='(min-width: 1024px) 10vw, 18vw' />
                                                </div>
                                            </motion.div>
                                            <motion.div className='absolute bottom-[-18%] left-1/2 w-[25%] -translate-x-1/2 will-change-transform' style={{ x: browserX }}>
                                                <div className='transition-[translate] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 max-lg:group-data-[view=on]/view:-translate-y-4'>
                                                    <PhoneFrame src={study.screens.front} alt='' sizes='(min-width: 1024px) 12vw, 22vw' />
                                                </div>
                                            </motion.div>
                                        </div>
                                    )}
                                    {!study.screens && (study.cover
                                        ? (
                                            <div className='absolute inset-0 bg-[radial-gradient(85%_75%_at_45%_0%,rgb(var(--accent)/0.55),#05060b_78%)]'>
                                                <div aria-hidden className='blueprint-grid edge-fade-radial absolute inset-0 opacity-30' />
                                                <motion.div className='absolute left-[7%] top-[11%] w-[72%] will-change-transform' style={{ x: browserX }}>
                                                    <div className='transition-[translate,scale] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.03] max-lg:group-data-[view=on]/view:-translate-y-2'>
                                                        <BrowserFrame src={study.cover.desktop} alt='' domain={study.cover.domain} sizes='(min-width: 1024px) 34vw, 74vw' />
                                                    </div>
                                                </motion.div>
                                                <motion.div className='absolute bottom-[-20%] right-[8%] w-[21%] will-change-transform' style={{ x: phoneX }}>
                                                    <div className='rotate-[4deg] transition-[translate,rotate] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-5 group-hover:rotate-0 max-lg:group-data-[view=on]/view:-translate-y-5'>
                                                        <PhoneFrame src={study.cover.mobile} alt='' sizes='(min-width: 1024px) 10vw, 22vw' />
                                                    </div>
                                                </motion.div>
                                            </div>
                                        )
                                        : (
                                            <motion.div className='absolute inset-y-[-6%] inset-x-[-20%] will-change-transform' style={{ x: imageX, scale: imageScale }}>
                                                <Image
                                                    src={study.photo.src}
                                                    alt={study.photo.alt}
                                                    fill
                                                    sizes='(min-width: 1024px) 60vw, 100vw'
                                                    className='object-cover transition-[scale] duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]'
                                                    style={{ objectPosition: study.photo.position ?? '50% 50%' }}
                                                />
                                            </motion.div>
                                        ))}
                                </motion.div>

                                <div aria-hidden className='absolute inset-0 bg-linear-to-t from-void/80 via-void/5 to-void/20' />
                                <div aria-hidden className='absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_110%,rgb(var(--accent)/0.35),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100 max-lg:group-data-[view=on]/view:opacity-100' />
                                <span aria-hidden className='absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-bone/15 to-transparent opacity-0 transition-[translate,opacity] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[420%] group-hover:opacity-100' />
                                <PointerGlow size={420} color='rgb(var(--accent) / 0.28)' />
                            </motion.div>
                            {/* DXL CHANGE: yahan se "Live project" badge aur arrow button ke 2 blocks hataye (kuch add nahi hua) */}
                            <span className='absolute bottom-4 left-4 z-20 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/90'>
                                <span aria-hidden className='size-1.5 bg-[rgb(var(--accent))]' />
                                {study.sector}
                            </span>
                        </motion.div>
                    </div>

                    {study.screens?.mark && (
                        <motion.div
                            aria-hidden
                            className={cn(
                                'pointer-events-none absolute z-30 drop-shadow-[0_30px_40px_rgb(0_0_0/0.7)] will-change-transform',
                                desktop ? '-bottom-[6%] -right-[3%] w-[17%]' : 'bottom-[8%] right-[6%] w-[18%]'
                            )}
                            style={{ x: shotX, y: shotY, rotate: shotRotate, z: 60 }}
                        >
                            <div className='relative aspect-square transition-[translate,rotate] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-hover:rotate-[20deg] max-lg:group-data-[view=on]/view:-translate-y-3'>
                                <span className='absolute -inset-[18%] animate-spin-slow rounded-full border border-dashed border-bone/25' />
                                <Image src={study.screens.mark} alt='' fill sizes='(min-width: 1024px) 8vw, 18vw' className='object-contain' />
                            </div>
                        </motion.div>
                    )}

                    {!study.cover && !study.screens && (
                        <motion.div
                            aria-hidden
                            className={cn(
                                'pointer-events-none absolute z-30 drop-shadow-[0_30px_40px_rgb(0_0_0/0.7)] will-change-transform',
                                desktop ? '-bottom-[7%] -right-[5%] w-[40%]' : 'bottom-[6%] right-[5%] w-[40%]'
                            )}
                            style={{ x: shotX, y: shotY, rotate: shotRotate, z: 60 }}
                        >
                            <div className='transition-[translate] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 max-lg:group-data-[view=on]/view:-translate-y-3'>
                                <div className='chamfer aspect-[4/3] overflow-hidden ring-1 ring-bone/10 [--chamfer:12px]'>
                                    <StudyMockup slug={study.slug} />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </Tilt>

                <div className={cn('relative', desktop ? 'mt-10' : 'mt-6')}>
                    <motion.p className='flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ash' style={{ opacity: textFade }}>
                        <span aria-hidden className='h-px w-8 bg-bone/20 transition-[width,background-color] duration-700 group-hover:w-14 group-hover:bg-ignition' />
                        <span>{study.location}</span>
                    </motion.p>

                    <h3 className='mt-3 overflow-hidden pb-1 text-[clamp(1.9rem,3vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.045em]'>
                        <motion.span className='block transition-colors duration-300 group-hover:text-ignition max-lg:duration-700 max-lg:group-data-[view=on]/view:text-ignition' style={{ y: nameY }}>
                            <RollText text={study.name} />
                        </motion.span>
                    </h3>

                    <motion.p className='mt-2 line-clamp-2 max-w-lg leading-relaxed text-bone/60' style={{ opacity: textFade }}>
                        {study.brief}
                    </motion.p>
                </div>
            </TransitionLink>
        </motion.article>
    )
}

export const GalleryPanel = memo(Panel)
