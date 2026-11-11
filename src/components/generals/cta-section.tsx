import type { FC, ReactNode } from 'react'

import { Reveal } from '@/components/motion/reveal'
import { ButtonLink } from '@/components/generals/button-link'
import { whatsappLink } from '@/constants/site'

interface CtaSectionProps {
    title?: string
    text?: string
    label?: string
}

/* The closing note on every page: one question, one line and two ways to reach us, with room around it. */
export const CtaSection: FC<CtaSectionProps> = ({
    title = "Have something to build?",
    text = "Tell us what you are planning. Every project is scoped and quoted after a short call.",
    label = "Start a project"
}): ReactNode => {
    return (
        <section id='start' className='relative py-32 md:py-48'>
            <div className='shell'>
                <Reveal y={16}>
                    <p className='text-[15px] text-ash'>
                        {label}
                    </p>
                </Reveal>

                <Reveal delay={0.05}>
                    <h2 className='mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,6.5rem)] font-medium leading-[0.95]'>
                        {title}
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <p className='mt-8 max-w-md text-lg leading-relaxed text-bone/65'>
                        {text}
                    </p>
                </Reveal>

                <Reveal delay={0.15} className='mt-12 flex flex-wrap gap-3'>
                    <ButtonLink href='/contact' size='lg'>
                        Start a project
                    </ButtonLink>
                    <ButtonLink href={whatsappLink} variant='outline' size='lg' icon='whatsapp'>
                        WhatsApp
                    </ButtonLink>
                </Reveal>
            </div>
        </section>
    )
}
