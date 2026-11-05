import type { FC, ReactNode } from 'react'
import type { WorkStudy } from '@/types'

import { useRef } from 'react'
import { useInView } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Tilt } from '@/components/motion/tilt'
import { RollText } from '@/components/motion/roll-text'
import { TransitionLink } from '@/components/motion/page-transition'
import { StudyMockup } from '@/components/landing/work-mockups'
import { WorkPhotoFrame } from '@/components/landing/work-photo'
import { BrowserFrame, PhoneFrame } from '@/components/landing/device-frames'
import { projectLabel } from '@/constants/work'

interface WorkCardProps {
    study: WorkStudy
    className?: string
}

/*
 * Photo first. On hover the photo zooms and dims, the drawn screen for the project rises out of
 * the bottom edge, and the title letters roll. Below lg there is no hover, so the same reveal plays
 * when the card settles in the middle of the screen (data-view on the wrapper drives it).
 */
export const WorkCard: FC<WorkCardProps> = ({ study, className }): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { margin: '0px -15% 0px -15%', amount: 0.6 })

    return (
        <div ref={ref} data-view={inView ? 'on' : 'off'} className={cn('group/view', className)}>
            <TransitionLink
                href={`/work#${study.slug}`}
                data-cursor={study.live ? 'View project' : 'View study'}
                className='group block'
            >
                <Tilt className='chamfer relative aspect-[4/3] overflow-hidden bg-graphite [--chamfer:22px]' max={5}>
                    {study.cover
                        ? (
                            <div className='absolute inset-0 overflow-hidden bg-[radial-gradient(80%_70%_at_50%_0%,rgb(39_86_200/0.55),#05060b_75%)]'>
                                <div className='absolute left-[6%] top-[12%] w-[74%] transition-[translate,scale] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.03] max-lg:group-data-[view=on]/view:-translate-y-2'>
                                    <BrowserFrame src={study.cover.desktop} alt='' domain={study.cover.domain} sizes='(min-width: 768px) 34vw, 74vw' />
                                </div>
                                <div className='absolute bottom-[-18%] right-[7%] w-[22%] rotate-[4deg] transition-[translate,rotate] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 group-hover:rotate-0 max-lg:group-data-[view=on]/view:-translate-y-4'>
                                    <PhoneFrame src={study.cover.mobile} alt='' sizes='(min-width: 768px) 10vw, 22vw' />
                                </div>
                            </div>
                        )
                        : (
                        <WorkPhotoFrame
                            photo={study.photo}
                            sizes='(min-width: 768px) 46vw, 100vw'
                            className='absolute inset-0'
                            imageClassName='transition-[scale,filter] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] group-hover:brightness-[0.55] max-lg:group-data-[view=on]/view:scale-[1.08] max-lg:group-data-[view=on]/view:brightness-[0.55]'
                        />
                        )}
                         <div aria-hidden className='absolute inset-0 bg-linear-to-t from-void/75 via-void/10 to-transparent' />

                    {!study.cover && <div
                        aria-hidden
                        className='pointer-events-none absolute bottom-[8%] left-1/2 z-10 w-[72%] -translate-x-1/2 translate-y-[130%] rotate-[-6deg] drop-shadow-[0_30px_40px_rgb(0_0_0/0.65)] transition-[translate,rotate] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rotate-0 max-lg:delay-300 max-lg:group-data-[view=on]/view:translate-y-0 max-lg:group-data-[view=on]/view:rotate-0'
                    >
                        <div className='chamfer aspect-[4/3] overflow-hidden [--chamfer:14px]'>
                            <StudyMockup slug={study.slug} />
                        </div>
                    </div>}

                    {study.live
                        ? (
                            <span className='chamfer-br absolute left-4 top-4 z-20 flex items-center gap-2 bg-ignition px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-void [--chamfer:6px]'>
                                <span aria-hidden className='relative flex size-1.5'>
                                    <span className='absolute inset-0 animate-ping-soft rounded-full bg-void' />
                                    <span className='relative size-1.5 rounded-full bg-void' />
                                </span>
                                {projectLabel(study)}
                            </span>
                        )
                        : (
                            <span className='chamfer-br absolute left-4 top-4 z-20 bg-void px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-bone [--chamfer:6px]'>
                                Concept {study.index}
                            </span>
                        )}

                    <span
                        aria-hidden
                        className='absolute right-4 top-4 z-20 flex size-11 items-center justify-center rounded-full border border-bone/30 bg-void/40 text-bone backdrop-blur-sm transition-[background-color,border-color,color,rotate] duration-500 group-hover:rotate-45 group-hover:border-ignition group-hover:bg-ignition group-hover:text-void max-lg:group-data-[view=on]/view:rotate-45 max-lg:group-data-[view=on]/view:border-ignition max-lg:group-data-[view=on]/view:bg-ignition max-lg:group-data-[view=on]/view:text-void'
                    >
                        <ArrowUpRight className='size-5' />
                    </span>

                    <span className='absolute bottom-4 left-4 z-20 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/85 transition-opacity duration-500 group-hover:opacity-0 max-lg:group-data-[view=on]/view:opacity-0'>
                        {study.sector}
                    </span>
                </Tilt>

                <div className='mt-5'>
                    <p className='font-mono text-[11px] uppercase tracking-[0.18em] text-ash'>
                        {study.location}
                    </p>
                    <h3 className='mt-2 text-2xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-ignition max-lg:duration-700 max-lg:group-data-[view=on]/view:text-ignition md:text-3xl'>
                        <RollText text={study.name} />
                    </h3>
                    <p className='mt-2 max-w-md leading-relaxed text-bone/65'>
                        {study.brief}
                    </p>
                </div>

  <span aria-hidden className='mt-5 block h-px w-full origin-left scale-x-0 bg-ignition transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 max-lg:delay-150 max-lg:group-data-[view=on]/view:scale-x-100' />
            </TransitionLink>
        </div>
    )
}