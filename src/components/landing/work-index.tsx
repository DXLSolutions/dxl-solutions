import type { FC, PointerEvent, ReactNode } from 'react'
import type { WorkStudySlug } from '@/types'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { TransitionLink } from '@/components/motion/page-transition'
import { allWork } from '@/constants/work'

import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    useVelocity
} from 'motion/react'

/*
 * The study index under the work page hero. With a mouse, a photo of the hovered project
 * follows the pointer, leaning into the direction of travel. Touch devices get the plain list.
 */
export const WorkIndex: FC = (): ReactNode => {
    const navRef = useRef<HTMLElement>(null)
    const [active, setActive] = useState<WorkStudySlug | null>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 })
    const springY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 })
    const velocityX = useVelocity(springX)
    const rotate = useTransform(velocityX, [-1600, 0, 1600], [-12, 0, 12], { clamp: true })
    const activeStudy = allWork.find(study => study.slug === active)

    const track = (event: PointerEvent<HTMLElement>, jump: boolean) => {
        if (event.pointerType !== 'mouse' || !navRef.current) return

        const rect = navRef.current.getBoundingClientRect()
        const nextX = event.clientX - rect.left
        const nextY = event.clientY - rect.top

        x.set(nextX)
        y.set(nextY)

        if (jump) {
            springX.jump(nextX)
            springY.jump(nextY)
        }
    }
return (
        <div className='grid gap-6 lg:grid-cols-12'>
            <nav
                ref={navRef}
                aria-label="Projects"
                className='group/list relative lg:col-span-12'
                onPointerEnter={event => track(event, true)}
                onPointerMove={event => track(event, false)}
                onPointerLeave={() => setActive(null)}
            >
                <ul className='grid border-t border-border sm:grid-cols-2'>
                    {allWork.map(study => (
                        <li
                            key={study.slug}
                            className='border-b border-border transition-opacity duration-500 group-hover/list:opacity-40 hover:opacity-100! sm:odd:border-r'
                        >
                            <TransitionLink
                                href={`#${study.slug}`}
                                onPointerEnter={event => {
                                    if (event.pointerType === 'mouse') setActive(study.slug)
                                }}
                                className='group relative flex items-center justify-between gap-4 overflow-hidden px-1 py-4 sm:px-4'
                            >
                                <span aria-hidden className='absolute inset-0 origin-left scale-x-0 bg-ignition/[0.08] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100' />

                                <span className='relative flex min-w-0 items-baseline gap-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2'>
                                    <span className='truncate text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-ignition'>
                                        {study.name}
                                    </span>
                                </span>

                                <span className='relative flex shrink-0 items-center gap-3'>
                                    <span className='hidden font-mono text-[10px] uppercase tracking-[0.18em] text-ash xl:inline'>
                                        {study.sector}
                                    </span>
                                    <ArrowDownRight aria-hidden className='size-4 text-ash transition-transform duration-500 group-hover:rotate-45 group-hover:text-ignition' />
                                </span>
                            </TransitionLink>
                        </li>
                    ))}
                </ul>
  <motion.div
                    aria-hidden
                    className='pointer-events-none absolute left-0 top-0 z-30 -ml-36 -mt-28 hidden w-72 lg:block'
                    style={{ x: springX, y: springY, rotate }}
                >
                    <motion.div
                        className='relative'
                        initial={false}
                        animate={active
                            ? { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                            : { opacity: 0, scale: 0.6, clipPath: 'inset(50% 50% 50% 50%)' }}
                        transition={{ duration: 0.5, ease: EASE_OUT }}
                    >
                        <div className='chamfer relative aspect-[4/3] overflow-hidden bg-graphite [--chamfer:14px]'>
                            {allWork.map(study => (
                                <motion.div
                                    key={study.slug}
                                    className='absolute inset-0'
                                    initial={false}
                                    animate={{ opacity: study.slug === active ? 1 : 0, scale: study.slug === active ? 1 : 1.25 }}
                                    transition={{ duration: 0.6, ease: EASE_OUT }}
                                >
                                    <Image
                                        src={study.photo.src}
                                        alt=''
                                        fill
                                        sizes='288px'
                                        className='object-cover'
                                        style={{ objectPosition: study.photo.position ?? '50% 50%' }}
                                    />
                                </motion.div>
                            ))}
                            <div className='absolute inset-0 bg-linear-to-t from-void/70 via-transparent to-transparent' />
                            <span className='absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone'>
                                {activeStudy ? activeStudy.sector : ''}
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            </nav>
        </div>
    )
}
