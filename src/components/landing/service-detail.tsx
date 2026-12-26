import type { FC, ReactNode } from 'react'
import type { Service, ServiceSlug } from '@/types'

import { useRef } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Spotlight } from '@/components/motion/spotlight'
import { VelocityMarquee } from '@/components/motion/marquee'
import { TransitionLink } from '@/components/motion/page-transition'
import { Asterisk } from '@/components/generals/logo'
import { ServiceWork } from '@/components/landing/service-work'
import { services } from '@/constants/services'

import {
    motion,
    useScroll,
    useTransform
} from 'motion/react'

import {
    Reveal,
    Stagger,
    StaggerItem
} from '@/components/motion/reveal'

import {
    SectionHeading,
    SectionLabel
} from '@/components/generals/section-heading'

const SHOWCASE_TONES: Record<ServiceSlug, string> = {
    web: 'bg-graphite',
    apps: 'bg-bone',
    ecommerce: 'bg-graphite',
    ai: 'theme-dark bg-[#141414] ring-1 ring-inset ring-bone/10',
    marketing: 'on-ignition bg-ignition',
    brand: 'theme-dark bg-[#141414] ring-1 ring-inset ring-bone/10'
}

interface ServiceSectionProps {
    service: Service
}

/* The discipline's live illustration, growing to full size as it scrolls into view. */
export const ServiceShowcase: FC<ServiceSectionProps> = ({ service }): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
    const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1])
    const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0])
    const opacity = useTransform(scrollYProgress, [0, 0.4], [0.3, 1])

    return (
        <section aria-label={`${service.title} illustration`} className='relative py-16 md:py-24'>
            <div className='shell [perspective:1400px]'>
                <motion.div
                    ref={ref}
                    aria-hidden
                    className={cn('chamfer relative h-[62svh] min-h-[380px] origin-bottom overflow-hidden p-5 [--chamfer:28px] md:h-[74svh] md:p-10', SHOWCASE_TONES[service.slug])}
                    style={{ scale, rotateX, opacity }}
                >
                    <ServiceWork slug={service.slug} className='size-full' />
                </motion.div>
            </div>
        </section>
    )
}

export const ServiceCapabilities: FC<ServiceSectionProps> = ({ service }): ReactNode => {
    return (
        <section id='what-we-do' className='relative py-28 md:py-44'>
            <div className='shell'>
                <SectionHeading
                    index='01'
                    label="What we do"
                    title={`${service.title}, end to end.`}
                    intro={service.summary}
                />

                <Stagger interval={0.08} className='mt-16 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3'>
                    {service.capabilities.map((capability, index) => (
                        <StaggerItem key={capability.title} className='h-full'>
                            <Spotlight className='flex h-full flex-col'>
                                <div className='flex items-center justify-between'>
                                    <span className='font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                        {service.index}.{String(index + 1).padStart(2, '0')}
                                    </span>
                                    <Asterisk className='size-4 text-ignition transition-transform duration-700 group-hover:rotate-90' />
                                </div>

                                <h3 className='mt-14 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-[1.75rem]'>
                                    {capability.title}
                                </h3>

                                <p className='mt-3 leading-relaxed text-bone/65'>
                                    {capability.text}
                                </p>
                            </Spotlight>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    )
}

export const ServiceDeliverables: FC<ServiceSectionProps> = ({ service }): ReactNode => {
    return (
        <section id='deliverables' className='relative bg-bone py-24 text-void md:py-32'>
            <div aria-hidden className='blueprint-grid-dark pointer-events-none absolute inset-0' />

            <div className='shell relative grid gap-14 lg:grid-cols-12'>
                <div className='lg:col-span-5'>
                    <div className='lg:sticky lg:top-32'>
                        <Reveal y={16}>
                            <SectionLabel label="Deliverables" index='02' tone='light' />
                        </Reveal>
                        <Reveal delay={0.05}>
                            <h2 className='mt-7 text-[clamp(2.4rem,5vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.045em]'>
                                What you receive.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <p className='mt-6 max-w-sm text-lg leading-relaxed text-void/70'>
                                The exact list depends on the scope. Most projects include everything here, written into the proposal before work starts.
                            </p>
                        </Reveal>
                    </div>
                </div>

                <Stagger as='ol' interval={0.07} className='border-t border-void/15 lg:col-span-7'>
                    {service.deliverables.map((deliverable, index) => (
                        <StaggerItem key={deliverable} as='li' x={-24} y={0} className='group flex items-center gap-5 border-b border-void/15 py-5 md:gap-8 md:py-6'>
                            <span className='w-8 shrink-0 font-mono text-[12px] font-semibold text-void/60'>
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className='flex-1 text-lg font-medium leading-snug tracking-[-0.01em] md:text-xl'>
                                {deliverable}
                            </span>
                            <span aria-hidden className='flex size-8 shrink-0 items-center justify-center border border-void/20 transition-colors duration-500 group-hover:border-void group-hover:bg-void group-hover:text-ignition'>
                                <Check className='size-4' />
                            </span>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    )
}

export const ServiceStack: FC<ServiceSectionProps> = ({ service }): ReactNode => {
    const tools = service.stack.flatMap(group => group.tools)

    return (
        <section id='stack' className='relative py-28 md:py-44'>
            <div className='shell'>
                <SectionHeading
                    index='04'
                    label="Stack"
                    title="Typical stack and tools."
                    intro="We choose tools to fit the project and your team, not the other way round."
                />
            </div>

            <div aria-hidden className='mt-14 border-y border-border py-5 md:mt-20 md:py-7'>
                <VelocityMarquee baseVelocity={1.3}>
                    {[...tools, ...tools].map((tool, index) => (
                        <span key={`${tool}-${index}`} /* DXL CHANGE: naya font (sirf ye ek line) */ className='flex items-center gap-8 px-8 font-heading text-[clamp(1.8rem,3.6vw,3.4rem)] font-semibold tracking-[-0.03em] text-bone/85'>
                            {tool}
                            <Asterisk className='size-[clamp(0.9rem,1.6vw,1.4rem)] text-ignition' />
                        </span>
                    ))}
                </VelocityMarquee>
            </div>

            <div className='shell'>
                <Stagger interval={0.08} className='mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4'>
                    {service.stack.map(group => (
                        <StaggerItem key={group.group} className='bg-void p-6 md:p-8'>
                            <h3 className='font-mono text-[11px] uppercase tracking-[0.2em] text-ignition'>
                                {group.group}
                            </h3>
                            <ul className='mt-6 flex flex-col gap-2.5'>
                                {group.tools.map(tool => (
                                    <li key={tool} className='text-lg text-bone/85'>
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    )
}

export const OtherServices: FC<ServiceSectionProps> = ({ service }): ReactNode => {
    const others = services.filter(item => item.slug !== service.slug)

    return (
        <section id='other-services' className='relative py-28 md:py-44'>
            <div className='shell'>
                <Reveal y={16}>
                    <SectionLabel label="Other disciplines" />
                </Reveal>

                <Stagger interval={0.1} className='mt-10 grid gap-4 md:grid-cols-6'>
                    {others.map((item, index) => (
                        <StaggerItem key={item.slug} className={cn('h-full', index < 3 ? 'md:col-span-2' : 'md:col-span-3')}>
                            <TransitionLink
                                href={`/services/${item.slug}`}
                                data-cursor='Explore'
                                className='group relative flex h-full min-h-[260px] flex-col overflow-hidden border border-border p-7 md:p-8'
                            >
                                <span aria-hidden className='absolute inset-0 origin-bottom scale-y-0 bg-ignition transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100' />

                                <span className='relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ash transition-colors duration-500 group-hover:text-void/70'>
                                    {item.index} / {String(services.length).padStart(2, '0')}
                                    <ArrowUpRight className='size-5 text-bone transition-all duration-500 group-hover:rotate-45 group-hover:text-void' />
                                </span>

                                <span /* DXL CHANGE: naya font (sirf ye ek line) */ className='relative mt-auto pt-14 font-heading text-[clamp(1.8rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.04em] transition-colors duration-500 group-hover:text-void'>
                                    {item.title}
                                </span>

                                <span className='relative mt-4 leading-relaxed text-bone/60 transition-colors duration-500 group-hover:text-void/75'>
                                    {item.summary}
                                </span>
                            </TransitionLink>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    )
}
