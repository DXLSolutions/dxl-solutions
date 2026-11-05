import type { FC, ReactNode } from 'react'

import { Reveal } from '@/components/motion/reveal'
import { Spotlight } from '@/components/motion/spotlight'
import { Asterisk } from '@/components/generals/logo'
import { SectionHeading } from '@/components/generals/section-heading'
import { engagementModels } from '@/constants/company'

interface EngagementModelsProps {
    index?: string
    title?: string
    intro?: string
    scramble?: boolean
}

const TAGS = ["Defined outcome", "Ongoing partnership"]

export const EngagementModels: FC<EngagementModelsProps> = ({
    index = '03',
    title = "Two simple ways to work with us.",
    intro = "Every project is scoped and quoted after a short call.",
    scramble = false
}): ReactNode => {
    return (
        <section id='engagement' className='relative py-24 md:py-36'>
            <div className='shell'>
                <SectionHeading index={index} label="Engagement" title={title} intro={intro} scramble={scramble} />

                <div className='mt-16 grid gap-6 md:mt-20 md:grid-cols-2'>
                    {engagementModels.map((model, modelIndex) => (
                        <Reveal key={model.title} delay={modelIndex * 0.12} className='h-full'>
                            <Spotlight className='flex h-full flex-col'>
                                <div className='flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                    <span>
                                        Model 0{modelIndex + 1}
                                    </span>
                                    <span className='text-ignition'>
                                        {TAGS[modelIndex]}
                                    </span>
                                </div>

                                <h3 className='mt-12 text-[clamp(2rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em]'>
                                    {model.title}
                                </h3>

                                <p className='mt-5 max-w-lg text-lg leading-relaxed text-bone/70'>
                                    {model.text}
                                </p>

                                <ul className='mt-10 grid gap-3 border-t border-border pt-8'>
                                    {model.points.map(point => (
                                        <li key={point} className='flex items-center gap-3 text-bone/85'>
                                            <Asterisk className='size-3.5 shrink-0 text-ignition transition-transform duration-700 group-hover:rotate-90' />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </Spotlight>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
