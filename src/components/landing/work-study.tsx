import type { FC, ReactNode } from 'react'
import type { WorkStudy, WorkSwatch } from '@/types'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'
import { Tilt } from '@/components/motion/tilt'
import { RotatingBadge } from '@/components/motion/rotating-badge'
import { FocusProbe } from '@/components/motion/focus-probe'
import { SplitReveal } from '@/components/motion/split-reveal'
import { TransitionLink } from '@/components/motion/page-transition'
import { Stagger, StaggerItem, Reveal } from '@/components/motion/reveal'
import { Asterisk } from '@/components/generals/logo'
import { SectionLabel } from '@/components/generals/section-heading'
import { StudyMockup } from '@/components/landing/work-mockups'
import { WorkPhotoFrame } from '@/components/landing/work-photo'
import { getService } from '@/constants/services'

interface StudySectionProps {
    study: WorkStudy
    reversed?: boolean
}

interface StudyVisualProps {
    study: WorkStudy
    reversed: boolean
}

/* Perceived brightness, so a swatch label stays readable on light and dark colours alike. */
const isLight = (hex: string): boolean => {
    const value = Number.parseInt(hex.slice(1), 16)
    const red = (value >> 16) & 255
    const green = (value >> 8) & 255
    const blue = value & 255

    return 0.299 * red + 0.587 * green + 0.114 * blue > 150
}

/* Colour swatches that rise in one by one and widen under the pointer. */
export const PaletteStrip: FC<{ palette: WorkSwatch[] }> = ({ palette }): ReactNode => {
    return (
        <Stagger interval={0.07} className='mt-10 flex h-20 gap-1.5'>
            {palette.map(color => (
                <StaggerItem
                    key={color.hex}
                    y={24}
                    className='flex min-w-0 flex-1 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:grow-[2.6]'
                >
                    <span
                        className={cn('flex size-full min-w-0 flex-col justify-end p-3 ring-1 ring-inset ring-bone/10', isLight(color.hex) ? 'text-void' : 'text-bone')}
                        style={{ backgroundColor: color.hex }}
                    >
                        <span className='truncate font-mono text-[10px] uppercase tracking-[0.14em]'>
                            {color.name}
                        </span>
                        <span className='truncate font-mono text-[10px] uppercase tracking-[0.14em] opacity-70'>
                            {color.hex}
                        </span>
                         </span>
                </StaggerItem>
            ))}
        </Stagger>
    )
}

/*
 * The photo wipes open and zooms out with the scroll, while the drawn screen floats over its
 * corner at a faster pace, so the two layers slide past each other. Sticky on large screens.
 */
const StudyVisual: FC<StudyVisualProps> = ({ study, reversed }): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const screenY = useTransform(scrollYProgress, [0, 1], [90, -70])
    const screenRotate = useTransform(scrollYProgress, [0, 1], reversed ? [5, -2] : [-5, 2])
    const badgeRotate = useTransform(scrollYProgress, [0, 1], [-120, 160])

    return (
        <div ref={ref} className='lg:sticky lg:top-28'>
            <div className='relative pb-[16%]'>
                <div className='chamfer relative aspect-[4/3] bg-graphite [--chamfer:26px] lg:aspect-[3/2]'>
                    <WorkPhotoFrame
                        photo={study.photo}
                        sizes='(min-width: 1024px) 56vw, 100vw'
                        className='absolute inset-0'
                    />
                    <div aria-hidden className='absolute inset-0 bg-linear-to-t from-void/55 via-transparent to-void/25' />
                    <span
                        className={cn(
                            'chamfer-br absolute bottom-5 bg-void px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-bone [--chamfer:6px]',
                            reversed ? 'right-5' : 'left-5'
                        )}
                    >
                        {study.sector}
                    </span>
                </div>

                <Reveal
                    y={0}
                    scale={0.4}
                    delay={0.7}
                    className={cn('absolute top-5 z-20', reversed ? 'right-5' : 'left-5')}
                >
                    <RotatingBadge
                        id={study.slug}
                        text={`Concept study · ${study.index} · DXL Solutions · `}
                        rotate={badgeRotate}
                    />
                </Reveal>

                <motion.div
                    className={cn(
                        'absolute bottom-0 z-10 w-[56%] drop-shadow-[0_40px_50px_rgb(0_0_0/0.7)]',
                        reversed ? 'left-0 lg:-left-6' : 'right-0 lg:-right-6'
                    )}
                    style={{ y: screenY, rotate: screenRotate }}
                >
                    <Reveal y={70} duration={1.2} delay={0.35}>
                        <Tilt className='chamfer aspect-[4/3] overflow-hidden bg-graphite [--chamfer:18px]' max={6}>
                            <div aria-hidden className='size-full'>
                                <StudyMockup slug={study.slug} />
                            </div>
                        </Tilt>
                    </Reveal>
                </motion.div>
            </div>

            <PaletteStrip palette={study.palette} />
        </div>
    )
}

export const StudySection: FC<StudySectionProps> = ({ study, reversed = false }): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const indexX = useTransform(scrollYProgress, [0, 1], reversed ? ['14%', '-14%'] : ['-14%', '14%'])

    return (
        <section ref={ref} id={study.slug} className='relative scroll-mt-24 overflow-x-clip border-t border-border py-20 md:py-32'>
            <motion.span
                aria-hidden
                className={cn(
                    'type-outline pointer-events-none absolute top-6 select-none text-[clamp(9rem,28vw,26rem)] font-semibold leading-none tracking-[-0.06em] [--outline-color:rgb(244_238_229/0.07)] [--outline-width:1px]',
                    reversed ? 'left-0' : 'right-0'
                )}
                style={{ x: indexX }}
            >
                {study.index}
            </motion.span>

            <div className='shell relative grid gap-14 lg:grid-cols-12 lg:gap-16'>
                <div className={cn('lg:col-span-5', reversed && 'lg:order-2')}>
                    <Reveal y={16}>
                        <SectionLabel index={study.index} label="Concept study" />
                    </Reveal>

                    <SplitReveal
                        as='h2'
                        text={study.name}
                        className='mt-7 text-[clamp(2.6rem,5.4vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.05em]'
                    />
<Reveal delay={0.1}>
                        <p className='mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                            {study.sector}
                            {' / '}
                            {study.location}
                        </p>
                    </Reveal>

                    <Reveal delay={0.15} blur>
                        <p className='mt-8 border-l-2 border-ignition pl-5 text-xl leading-snug text-bone md:text-2xl'>
                            {study.brief}
                        </p>
                    </Reveal>

                    <dl className='mt-12 grid gap-10'>
                        <Reveal>
                            <dt className='font-mono text-[11px] uppercase tracking-[0.2em] text-ignition'>
                                The imagined brief
                            </dt>
                            <dd className='mt-3 text-lg leading-relaxed text-bone/70'>
                                {study.challenge}
                            </dd>
                        </Reveal>

                        <Reveal>
                            <dt className='font-mono text-[11px] uppercase tracking-[0.2em] text-ignition'>
                                How we answered it
                            </dt>
                            <dd>
                                <Stagger as='ul' interval={0.08} className='mt-4 border-t border-border'>
                                    {study.approach.map(item => (
                                        <StaggerItem
                                            key={item}
                                            as='li'
                                            x={-16}
                                            y={0}
                                            className='group/item group/focus relative flex items-start gap-4 border-b border-border py-4 transition-colors duration-300 hover:bg-bone/[0.03]'
                                        >
                                            <FocusProbe />
                                            <Asterisk className='mt-1.5 size-3.5 shrink-0 text-ignition transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/item:rotate-90 max-lg:group-data-[focus=on]/focus:rotate-90' />
                                            <span className='leading-relaxed text-bone/85 transition-transform duration-500 group-hover/item:translate-x-1 max-lg:group-data-[focus=on]/focus:translate-x-1 max-lg:group-data-[focus=on]/focus:text-bone'>
                                                {item}
                                            </span>
                                        </StaggerItem>
                                    ))}
                                </Stagger>
                            </dd>
                        </Reveal>
                         <Reveal>
                            <dt className='font-mono text-[11px] uppercase tracking-[0.2em] text-ignition'>
                                Scope
                            </dt>
                            <dd>
                                <Stagger interval={0.06} className='mt-4 flex flex-wrap gap-2'>
                                    {study.scope.map(item => (
                                        <StaggerItem
                                            key={item}
                                            y={14}
                                            className='border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bone/80 transition-colors duration-300 hover:border-ignition hover:text-bone'
                                        >
                                            {item}
                                        </StaggerItem>
                                    ))}
                                </Stagger>
                            </dd>
                        </Reveal>

                        <Reveal>
                            <dt className='font-mono text-[11px] uppercase tracking-[0.2em] text-ignition'>
                                Disciplines
                            </dt>
                            <dd className='mt-4 flex flex-wrap gap-x-6 gap-y-2'>
                                {study.services.map(slug => {
                                    const service = getService(slug)

                                    if (!service) return null

                                    return (
                                        <TransitionLink
                                            key={slug}
                                            href={`/services/${slug}`}
                                            className='text-bone underline decoration-bone/30 underline-offset-[6px] transition-colors duration-300 hover:text-ignition hover:decoration-ignition'
                                        >
                                            {service.title}
                                        </TransitionLink>
                                    )
                                })}
                            </dd>
                        </Reveal>
                    </dl>
                </div>

                <div className={cn('lg:col-span-7', reversed && 'lg:order-1')}>
                    <StudyVisual study={study} reversed={reversed} />
                </div>
            </div>
        </section>
    )
}
