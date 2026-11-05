import type { FC, ReactNode } from 'react'

import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { PageHero } from '@/components/generals/page-hero'
import { Asterisk } from '@/components/generals/logo'
import { Reveal } from '@/components/motion/reveal'
import { ContactForm } from '@/components/landing/contact-form'
import { nextSteps } from '@/constants/company'
import { formatTime, useNow } from '@/hooks/use-now'

import {
    emailLink,
    siteConfig,
    whatsappLink
} from '@/constants/site'

const DirectChannels: FC = (): ReactNode => {
    const now = useNow(1000)

    return (
        <div className='chamfer relative overflow-hidden bg-graphite p-7 [--chamfer:22px] md:p-8'>
            <div aria-hidden className='blueprint-grid pointer-events-none absolute inset-0 [--grid-size:40px]' />

            <div className='relative'>
                <p className='flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                    <Asterisk className='size-3 text-ignition' />
                    Direct line
                </p>

                <ul className='mt-6 border-t border-border'>
                    <li>
                        <a href={emailLink} className='group flex items-center justify-between gap-4 border-b border-border py-5'>
                            <span className='flex items-center gap-4'>
                                <Mail aria-hidden className='size-5 text-ignition' />
                                <span>
                                    <span className='block font-mono text-[10px] uppercase tracking-[0.2em] text-ash'>
                                        Email
                                    </span>
                                    <span className='block text-lg font-semibold tracking-[-0.01em] transition-colors duration-300 group-hover:text-ignition md:text-xl'>
                                        {siteConfig.email}
                                    </span>
                                </span>
                            </span>
                            <ArrowUpRight aria-hidden className='size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45' />
                        </a>
                    </li>

                    <li>
                        <a href={whatsappLink} target='_blank' rel='noopener noreferrer' className='group flex items-center justify-between gap-4 border-b border-border py-5'>
                            <span className='flex items-center gap-4'>
                                <MessageCircle aria-hidden className='size-5 text-ignition' />
                                <span>
                                    <span className='block font-mono text-[10px] uppercase tracking-[0.2em] text-ash'>
                                        WhatsApp
                                    </span>
                                    <span className='block text-lg font-semibold tracking-[-0.01em] transition-colors duration-300 group-hover:text-ignition md:text-xl'>
                                        {siteConfig.whatsappDisplay}
                                    </span>
                                </span>
                            </span>
                            <ArrowUpRight aria-hidden className='size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45' />
                            <span className='sr-only'>
                                (opens in a new tab)
                            </span>
                        </a>
                    </li>

                    <li className='flex items-center justify-between gap-4 py-5'>
                        <span className='flex items-center gap-4'>
                            <MapPin aria-hidden className='size-5 text-ignition' />
                            <span>
                                <span className='block font-mono text-[10px] uppercase tracking-[0.2em] text-ash'>
                                    Studio
                                </span>
                                <span className='block text-lg font-semibold tracking-[-0.01em] md:text-xl'>
                                    Karachi, Pakistan
                                </span>
                                <span className='block text-sm text-bone/60'>
                                    Working worldwide
                                </span>
                            </span>
                        </span>
                        <span className='text-right font-mono text-[11px] uppercase tracking-[0.16em] text-ash'>
                            Local time
                            <span className='block text-lg font-semibold tabular-nums tracking-normal text-bone'>
                                {now ? formatTime(now, 'Asia/Karachi') : '--:--'}
                            </span>
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    )
}

const NextSteps: FC = (): ReactNode => {
    return (
        <div className='border border-border p-7 md:p-8'>
            <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                What happens next
            </p>

            <ol className='mt-6 grid gap-6'>
                {nextSteps.map((step, index) => (
                    <li key={step} className='flex gap-4'>
                        <span className='flex size-8 shrink-0 items-center justify-center border border-ignition font-mono text-xs font-semibold text-ignition'>
                            {index + 1}
                        </span>
                        <p className='pt-1 leading-relaxed text-bone/75'>
                            {step}
                        </p>
                    </li>
                ))}
            </ol>
        </div>
    )
}

const Contact: FC = (): ReactNode => {
    return (
        <Layout>
            <Seo
                title="Start a project"
                description="Tell DXL Solutions what you are building. Send a project brief, email info@dxl.global or message us on WhatsApp. Every project is scoped and quoted after a short call."
            />

            <PageHero
                label="Contact"
                title="Tell us what you are building."
                intro="Every project is scoped and quoted after a short call. Send us a brief below, or reach us by email or WhatsApp."
                accents={{ building: 'text-ignition' }}
            />

            <section id='brief' className='relative py-20 md:py-28'>
                <div className='shell grid gap-16 lg:grid-cols-12 lg:gap-12'>
                    <Reveal className='lg:col-span-7' y={40}>
                        <ContactForm />
                    </Reveal>

                    <aside className='lg:col-span-5 lg:col-start-8' aria-label="Other ways to reach us">
                        <div className='grid gap-6 lg:sticky lg:top-28'>
                            <Reveal delay={0.1}>
                                <DirectChannels />
                            </Reveal>
                            <Reveal delay={0.2}>
                                <NextSteps />
                            </Reveal>
                        </div>
                    </aside>
                </div>
            </section>
        </Layout>
    )
}

export default Contact
