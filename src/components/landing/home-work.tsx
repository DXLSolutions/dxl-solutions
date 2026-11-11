import type { FC, ReactNode } from 'react'

import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { ArrowLink } from '@/components/generals/button-link'
import { TransitionLink } from '@/components/motion/page-transition'
import { liveProjects } from '@/constants/work'

const FEATURED = 2

/* Two projects shown big, the rest as a plain list of names. */
export const HomeWork: FC = (): ReactNode => {
    const featured = liveProjects.slice(0, FEATURED)
    const rest = liveProjects.slice(FEATURED)

    return (
        <section id='work' className='shell py-32 md:py-48'>
            <Reveal className='flex items-end justify-between gap-6'>
                <h2 className='text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-none'>
                    Selected work
                </h2>
                <ArrowLink href='/work' className='hidden sm:inline-flex'>
                    All projects
                </ArrowLink>
            </Reveal>

            <div className='mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-2'>
                {featured.map((project, index) => (
                    <Reveal key={project.slug} delay={index * 0.08}>
                        <TransitionLink href={`/work#${project.slug}`} className='group block'>
                            <div className='aspect-[4/3] overflow-hidden bg-graphite'>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={project.photo.src}
                                    alt={project.photo.alt}
                                    loading='lazy'
                                    decoding='async'
                                    className='size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
                                    style={{ objectPosition: project.photo.position }}
                                />
                            </div>
                            <div className='mt-6 flex items-baseline justify-between gap-6'>
                                <h3 className='text-2xl font-medium md:text-3xl'>
                                    {project.name}
                                </h3>
                                <p className='text-right text-[14px] text-ash'>
                                    {project.sector}
                                </p>
                            </div>
                        </TransitionLink>
                    </Reveal>
                ))}
            </div>

            <ul className='mt-24 border-b border-border md:mt-32'>
                {rest.map(project => (
                    <li key={project.slug} className='border-t border-border'>
                        <TransitionLink
                            href={`/work#${project.slug}`}
                            className='group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-7 md:grid-cols-12 md:py-9'
                        >
                            <span className='font-heading text-[clamp(1.5rem,3vw,2.4rem)] font-medium leading-tight text-bone/80 transition-colors duration-300 group-hover:text-bone md:col-span-6'>
                                {project.name}
                            </span>
                            <ArrowUpRight
                                aria-hidden
                                className='size-5 self-center text-ash transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ignition md:order-last md:col-span-1 md:justify-self-end'
                            />
                            <span className='col-span-2 text-[14px] text-ash md:col-span-3'>
                                {project.sector}
                            </span>
                            <span className='hidden text-[14px] text-ash md:col-span-2 md:block'>
                                {project.location}
                            </span>
                        </TransitionLink>
                    </li>
                ))}
            </ul>

            <ArrowLink href='/work' className='mt-12 sm:hidden'>
                All projects
            </ArrowLink>
        </section>
    )
}
