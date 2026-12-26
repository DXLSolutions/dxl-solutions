import type { FC, ReactNode } from 'react'

import Head from 'next/head'
import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { CtaSection } from '@/components/generals/cta-section'
import { HomeHero } from '@/components/landing/home-hero'
import { HomeTicker } from '@/components/landing/home-ticker'
import { HomeManifesto } from '@/components/landing/home-manifesto'
import { ServicesStack } from '@/components/landing/services-stack'
import { ProcessRail } from '@/components/landing/process-rail'
import { WorkPreview } from '@/components/landing/work-preview'
import { HomeWhy } from '@/components/landing/home-why'
import { HomeKarachi } from '@/components/landing/home-karachi'
import { processSteps } from '@/constants/company'
import { siteConfig } from '@/constants/site'
import { useSkipSections } from '@/hooks/use-skip-sections'

const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    'name': siteConfig.name,
    'description': siteConfig.description,
    'email': siteConfig.email,
    'telephone': siteConfig.whatsappDisplay,
    'areaServed': ["United Kingdom", "The Gulf", "United States", "Pakistan"],
    'knowsAbout': ["Web development", "Mobile app development", "Ecommerce", "Artificial intelligence", "Workflow automation", "Branding", "Digital marketing"],
    'address': {
        '@type': 'PostalAddress',
        'addressLocality': "Karachi",
        'addressCountry': 'PK'
    },
    'parentOrganization': {
        '@type': 'Organization',
        'name': 'DXL'
    }
}

const Home: FC = (): ReactNode => {
    /* Selected work is left out: it pins and measures its own track while scrolling. */
    useSkipSections('#main > :not(#work), footer')

    return (
        <Layout>
            <Seo />

            <Head>
                <meta name="facebook-domain-verification" content="r4jqd1ivgoxtnwt77ougvekr9v2341" />
                <script
                    type='application/ld+json'
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                />
            </Head>

            <HomeHero />
            <HomeTicker />
            <HomeManifesto />
            <ServicesStack />
            <ProcessRail
                steps={processSteps}
                intro="Every project follows the same four stages, with a live link to the work every week."
            />
            <WorkPreview />
            <HomeWhy />
            <HomeKarachi />
            <CtaSection />
        </Layout>
    )
}

export default Home
