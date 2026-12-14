import type { FC, ReactNode } from 'react'

import { Reveal } from '@/components/motion/reveal'
import { ButtonLink } from '@/components/generals/button-link'
import { SectionHeading } from '@/components/generals/section-heading'
import { WorkGallery } from '@/components/landing/work-gallery'
import { workDisclaimer } from '@/constants/work'

export const WorkPreview: FC = (): ReactNode => {
    return (
        <section id='work' className='relative py-28 md:py-48'>
            <div className='shell'>
                <SectionHeading
                    scramble
                    index='03'
                    label="Selected work"
                    title="Live work, and how we think."
                    intro={workDisclaimer}
                />
            </div>

            <WorkGallery />

            <Reveal className='shell mt-20 flex justify-center md:mt-28 lg:mt-16'>
                <ButtonLink href='/work' variant='outline' size='lg'>
                    See all the work
                </ButtonLink>
            </Reveal>
        </section>
    )
}
