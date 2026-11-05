import type { FC, ReactNode } from 'react'

import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { PageHero } from '@/components/generals/page-hero'
import { ButtonLink } from '@/components/generals/button-link'
import { CtaSection } from '@/components/generals/cta-section'
import { EngagementModels } from '@/components/generals/engagement-models'
import { ServicesIndex } from '@/components/landing/services-index'
import { ProcessRail } from '@/components/landing/process-rail'
import { processSteps } from '@/constants/company'

const Services: FC = (): ReactNode => {
    return (
        <Layout>
            <Seo
                title="Services"
                description="Websites and web apps, mobile apps, marketing and social, branding and design. Four disciplines from one senior team at DXL Solutions in Karachi."
            />

            <PageHero
                label="Services"
                title="Everything a growing company needs to look, work and sell better."
                intro="Four disciplines in one place. Hire us for one, or bring us all four so your brand, your product and your marketing pull in the same direction."
                accents={{ sell: 'text-ignition' }}
            >
                <ButtonLink href='/contact' size='lg' magnetic>
                    Start a project
                </ButtonLink>
                <ButtonLink href='/work' variant='outline' size='lg'>
                    See our work
                </ButtonLink>
            </PageHero>

            <ServicesIndex />

            <ProcessRail
                steps={processSteps}
                index='02'
                intro="The same four stages for every discipline, with a live link to the work every week."
            />

            <EngagementModels />

            <CtaSection />
        </Layout>
    )
}

export default Services
