import type { FC, ReactNode } from 'react'
import type { MotionValue } from 'motion/react'
import type { Service } from '@/types'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'
import { ArrowLink } from '@/components/generals/button-link'
import { SectionHeading } from '@/components/generals/section-heading'
import { ServiceWork } from '@/components/landing/service-work'
import { services } from '@/constants/services'

interface CardTheme {
    card: string
    muted: string
    chip: string
    index: string
    link: string
}

const THEMES: CardTheme[] = [
    { card: 'bg-graphite text-bone', muted: 'text-bone/65', chip: 'border-bone/15 text-bone/85', index: 'text-ignition', link: 'text-bone' },
    { card: 'bg-bone text-void', muted: 'text-void/70', chip: 'border-void/15 text-void/85', index: 'text-void', link: 'text-void' },
    { card: 'on-ignition bg-ignition text-void', muted: 'text-void/75', chip: 'border-void/25 text-void', index: 'text-void', link: 'text-void' },
    { card: 'theme-dark bg-[#141414] text-bone ring-1 ring-inset ring-bone/10', muted: 'text-bone/65', chip: 'border-bone/15 text-bone/85', index: 'text-ignition', link: 'text-bone' }
]

/* How far down the last card settles. Shared between the cards, so adding services never pushes one off a phone screen. */
const STACK_OFFSET = 78

interface StackCardProps {
    service: Service
    index: number
    total: number
    progress: MotionValue<number>
}

const StackCard: FC<StackCardProps> = ({ service, index, total, progress }): ReactNode => {
    const theme = THEMES[index % THEMES.length]
    const targetScale = 1 - (total - index) * 0.04
    const scale = useTransform(progress, [index / total, 1], [1, targetScale])
    const dim = useTransform(progress, [index / total, Math.min((index + 1) / total, 1)], [0, index === total - 1 ? 0 : 0.35])

    return (
        <div className='sticky top-0 flex h-svh items-center justify-center px-[clamp(1.25rem,4vw,3rem)]'>
            <motion.article
                className={cn(
                    'chamfer relative flex h-[min(82svh,700px)] max-md:h-[min(90svh,780px)] w-full max-w-[1344px] origin-top flex-col overflow-hidden [--chamfer:24px] md:h-[min(74svh,660px)] md:[--chamfer:32px] will-change-transform',
                    theme.card
                )}
                style={{ scale, top: `calc(${index * STACK_OFFSET / Math.max(total - 1, 1)}px - 2svh)` }}
            >
                <div className='flex h-full flex-col gap-8 p-6 max-md:gap-5 max-md:p-5 md:grid md:grid-cols-12 md:gap-10 md:p-10 lg:p-14'>
                     <div className='flex flex-col md:col-span-6'>
                        <div className='flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]'>
                            <span className={theme.muted}>
                                Discipline
                                {' '}
                                <span className={cn('font-semibold', theme.index)}>
                                    {service.index}
                                </span>
                                {' / 0'}
                                {total}
                            </span>
                            <span className={cn('hidden sm:inline', theme.muted)}>
                                {service.shortTitle}
                            </span>
                        </div>

                        <h3 className='mt-6 text-[clamp(2.1rem,4.4vw,4.3rem)] font-semibold leading-[0.95] tracking-[-0.045em] md:mt-10'>
                            {service.title}
                        </h3>

                        <p className={cn('mt-5 max-w-md text-base leading-relaxed md:text-lg', theme.muted)}>
                            {service.summary}
                        </p>

                        <ul className='mt-6 flex flex-wrap gap-2'>
                            {service.bullets.map(bullet => (
                                <li key={bullet} className={cn('border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] md:text-[11px]', theme.chip)}>
                                    {bullet}
                                </li>
                            ))}
                        </ul>

                        <div className='mt-auto hidden pt-8 md:block'>
                            <ArrowLink href={`/services/${service.slug}`} className={theme.link} cursor='Explore'>
                                {service.exploreLabel}
                            </ArrowLink>
                        </div>
                    </div>

                    <div aria-hidden className='relative min-h-0 flex-1 max-md:min-h-[300px] max-md:[@media(max-height:640px)]:hidden md:col-span-6 md:h-full'>
                        <ServiceWork slug={service.slug} className='absolute inset-0' />
                    </div>

                    <div className='md:hidden'>
                        <ArrowLink href={`/services/${service.slug}`} className={theme.link}>
                            {service.exploreLabel}
                        </ArrowLink>
                    </div>
                </div>

                 <motion.span
                    aria-hidden
                    className='pointer-events-none absolute inset-0 bg-void'
                    style={{ opacity: dim }}
                />
            </motion.article>
        </div>
    )
}

export const ServicesStack: FC = (): ReactNode => {
    const container = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] })

    return (
        <section id='services' className='relative pt-28 md:pt-48'>
            <div className='shell'>
                <SectionHeading
                    scramble
                    index='01'
                    label="Services"
                    title="Six services. One team that talks to itself."
                    intro="Websites, apps, online stores, AI and brand usually sit with different suppliers. We keep them together, so the thinking behind your identity carries through to your product, your store and your next campaign."
                />
            </div>

            <div ref={container} className='relative mt-10 md:mt-16'>
                {services.map((service, index) => (
                    <StackCard
                        key={service.slug}
                        service={service}
                        index={index}
                        total={services.length}
                        progress={scrollYProgress}
                    />
                ))}
            </div>
        </section>
    )
}
