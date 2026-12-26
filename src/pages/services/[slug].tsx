import type { FC, ReactNode } from 'react'
import type { GetStaticPaths, GetStaticProps } from 'next'
import type { SchemaNode, Service, ServiceSlug } from '@/types'

import { Fragment } from 'react'
import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { PageHero } from '@/components/generals/page-hero'
import { ButtonLink } from '@/components/generals/button-link'
import { CtaSection } from '@/components/generals/cta-section'
import { FaqList } from '@/components/generals/faq-list'
import { StepsGrid } from '@/components/generals/steps-grid'
import { Reveal } from '@/components/motion/reveal'
import { SplitReveal } from '@/components/motion/split-reveal'
import { getService, serviceSlugs } from '@/constants/services'
import { siteConfig } from '@/constants/site'
import { absoluteUrl, faqSchema, organizationRef } from '@/lib/schema'

import {
    OtherServices,
    ServiceCapabilities,
    ServiceDeliverables,
    ServiceShowcase,
    ServiceStack
} from '@/components/landing/service-detail'

import {
    SectionHeading,
    SectionLabel
} from '@/components/generals/section-heading'

interface ServicePageProps {
    slug: ServiceSlug
}

export const getStaticPaths: GetStaticPaths = async () => {
    return {
        paths: serviceSlugs.map(slug => ({ params: { slug } })),
        fallback: false
    }
}

export const getStaticProps: GetStaticProps<ServicePageProps> = async ({ params }) => {
    const slug = typeof params?.slug === 'string' ? params.slug : ''
    const service = getService(slug)

    if (!service) return { notFound: true }

    return { props: { slug: service.slug } }
}

const buildSchema = (service: Service): SchemaNode[] => {
    const path = `/services/${service.slug}`

    return [
        {
            '@type': 'Service',
            '@id': `${absoluteUrl(path)}#service`,
            'url': absoluteUrl(path),
            'name': service.title,
            'serviceType': service.title,
            'description': service.metaDescription,
            'provider': { ...organizationRef, 'email': siteConfig.email },
            'areaServed': ["United Kingdom", "The Gulf", "United States", "Pakistan"],
            'hasOfferCatalog': {
                '@type': 'OfferCatalog',
                'name': service.title,
                'itemListElement': service.capabilities.map(capability => ({
                    '@type': 'Offer',
                    'itemOffered': { '@type': 'Service', 'name': capability.title, 'description': capability.text }
                }))
            }
        },
        faqSchema(path, service.faqs)
    ]
}

const ServicePage: FC<ServicePageProps> = ({ slug }): ReactNode => {
    const service = getService(slug) as Service

    return (
        <Layout>
            <Seo title={service.title} description={service.metaDescription} schema={buildSchema(service)} />

            <Fragment key={service.slug}>
                <PageHero
                    label={service.title}
                    index={service.index}
                    title={service.headline}
                    intro={service.intro}
                    footer={(
                        <ul className='flex flex-wrap gap-2'>
                            {service.bullets.map(bullet => (
                                <li key={bullet} className='border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/75'>
                                    {bullet}
                                </li>
                            ))}
                        </ul>
                    )}
                >
                     <ButtonLink href={`/contact?service=${service.slug}`} size='lg' magnetic>
                        Discuss your project
                    </ButtonLink>
                    <ButtonLink href='/work' variant='outline' size='lg'>
                        See our work
                    </ButtonLink>
                </PageHero>

                <ServiceShowcase service={service} />

                <ServiceCapabilities service={service} />

                <ServiceDeliverables service={service} />

                <section id='process' className='relative py-28 md:py-44'>
                    <div className='shell'>
                        <SectionHeading
                            index='03'
                            label="Process"
                            title="From the opening conversation to launch and beyond."
                            intro="Clear stages, a dated plan and regular reviews, so you always know where the work stands."
                        />
                        <StepsGrid steps={service.process} className='mt-16 md:mt-24' />
                    </div>
                </section>

                <ServiceStack service={service} />

                <section id='faq' className='relative py-28 md:py-44'>
                    <div className='shell grid gap-14 lg:grid-cols-12'>
                        <div className='lg:col-span-4'>
                            <div className='lg:sticky lg:top-32'>
                                <Reveal y={16}>
                                    <SectionLabel index='05' label="FAQ" />
                                </Reveal>
                                <SplitReveal
                                    as='h2'
                                    text="Good questions."
                                    className='mt-7 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.045em]'
                                />
                                <Reveal delay={0.15}>
                                    <p className='mt-6 max-w-xs leading-relaxed text-bone/65'>
                                        Something else on your mind? Ask us on the first call. There is no obligation.
                                    </p>
                                </Reveal>
                            </div>
                        </div>
                 <div className='lg:col-span-8'>
                            <FaqList faqs={service.faqs} />
                        </div>
                    </div>
                </section>

                <CtaSection title={service.ctaHeading} />

                <OtherServices service={service} />
            </Fragment>
        </Layout>
    )
}

export default ServicePage
