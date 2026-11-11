import type { FC, ReactNode } from 'react'

import { Reveal } from '@/components/motion/reveal'
import { TransitionLink } from '@/components/motion/page-transition'
import { services } from '@/constants/services'

/* What we do, in four lines. */
export const HomeServices: FC = (): ReactNode => {
    return (
        <section id='services' className='shell py-32 md:py-48'>
            <div className='grid gap-12 md:grid-cols-12'>
                <Reveal className='md:col-span-4'>
                    <h2 className='text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-none'>
                        Services
                    </h2>
                </Reveal>

                <ul className='md:col-span-8'>
                    {services.map((service, index) => (
                        <Reveal key={service.slug} delay={index * 0.05} as='li' className='border-t border-border last:border-b'>
                            <TransitionLink
                                href={`/services/${service.slug}`}
                                className='group grid gap-3 py-8 sm:grid-cols-[3rem_1fr] md:py-10'
                            >
                                <span className='text-[14px] text-ash'>
                                    {service.index}
                                </span>
                                <span>
                                    <span className='block text-xl font-medium text-bone transition-colors duration-300 group-hover:text-ignition md:text-2xl'>
                                        {service.title}
                                    </span>
                                    <span className='mt-2 block max-w-lg text-[15px] leading-relaxed text-bone/60'>
                                        {service.summary}
                                    </span>
                                </span>
                            </TransitionLink>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    )
}
