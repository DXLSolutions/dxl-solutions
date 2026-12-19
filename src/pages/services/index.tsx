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
                description="Websites and web apps, mobile apps, ecommerce, AI and automation, branding and design, and marketing. IT solutions from one senior team at DXL Solutions in Karachi."
            />

            <PageHero
                label="Services"
                title="Everything a growing company needs to build, automate and sell better."
                intro="Six services in one place: web, mobile, ecommerce, AI, brand and marketing. Hire us for one, or bring us several so your product, your store and your brand pull in the same direction."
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
                intro="The same four stages for every service, with a live link to the work every week."
            />

            <EngagementModels />

            <CtaSection />
        </Layout>
    )
}

export default Services
