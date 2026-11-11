import type { FC, ReactNode } from 'react'

import Head from 'next/head'
import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { CtaSection } from '@/components/generals/cta-section'
import { HomeHero } from '@/components/landing/home-hero'
import { HomeStudio } from '@/components/landing/home-studio'
import { HomeWork } from '@/components/landing/home-work'
import { HomeServices } from '@/components/landing/home-services'
import { siteConfig } from '@/constants/site'

const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    'name': siteConfig.name,
    'description': siteConfig.description,
    'email': siteConfig.email,
    'telephone': siteConfig.whatsappDisplay,
    'areaServed': ["United Kingdom", "The Gulf", "United States", "Pakistan"],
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
    return (
        <Layout>
            <Seo />

            <Head>
                <script
                    type='application/ld+json'
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                />
            </Head>

            <HomeHero />
            <HomeWork />
            <HomeStudio />
            <HomeServices />
            <CtaSection />
        </Layout>
    )
}

export default Home
