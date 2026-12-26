import type { FC, ReactNode } from 'react'

import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { PageHero } from '@/components/generals/page-hero'
import { ButtonLink } from '@/components/generals/button-link'
import { CtaSection } from '@/components/generals/cta-section'
import { StepsGrid } from '@/components/generals/steps-grid'
import { SectionHeading } from '@/components/generals/section-heading'
import { EngagementModels } from '@/components/generals/engagement-models'
import { AboutFounder } from '@/components/landing/about-founder'
import { AboutStory } from '@/components/landing/about-story'
import { AboutPrinciples, PrinciplesTape } from '@/components/landing/about-principles'
import { FaqList } from '@/components/generals/faq-list'
import { Reveal } from '@/components/motion/reveal'
import { projectStart } from '@/constants/company'
import { companyFaqs } from '@/constants/faqs'
import { faqSchema } from '@/lib/schema'

const ABOUT_SCHEMA = [faqSchema('/about', companyFaqs)]

const About: FC = (): ReactNode => {
    return (
        <Layout>
            <Seo
                title="About"
                schema={ABOUT_SCHEMA}
                description="DXL Solutions is the creative and technology team of DXL, based in Karachi and working with companies in the UK, the Gulf, the US and Pakistan."
            />

            <PageHero
                label="About"
                title="The team that built DXL, now building for you."
                intro="DXL Solutions is the creative and technology team of DXL. We are based in Karachi and work with companies in the UK, the Gulf, the US and Pakistan."
                accents={{ you: 'text-ignition' }}
            >
                <ButtonLink href='/contact' size='lg' magnetic>
                    Start a project
                </ButtonLink>
                <ButtonLink href='/services' variant='outline' size='lg'>
                    Our services
                </ButtonLink>
            </PageHero>

            <AboutFounder />
            <AboutStory />
            <AboutPrinciples />
            <PrinciplesTape />

            <EngagementModels
                scramble
                index='04'
                title="Projects with a clear end, or a team on call every month."
            />

            <section id='how-we-start' className='relative py-28 md:py-48'>
                <div className='shell'>
                    <SectionHeading
                        scramble
                        index='05'
                        label="Getting started"
                        title="How a project starts."
                        intro="Three steps from first message to kickoff, with no obligation until you say yes."
                    />

                    <StepsGrid steps={projectStart} columns={3} className='mt-16 md:mt-24' />
                </div>
            </section>

            <section id='faq' className='relative pb-28 md:pb-48'>
                <div className='shell'>
                    <SectionHeading
                        scramble
                        index='06'
                        label="FAQ"
                        title="Common questions about us."
                    />

                    <Reveal className='mt-16 md:mt-24'>
                        <FaqList faqs={companyFaqs} />
                    </Reveal>
                </div>
            </section>

            <CtaSection />
        </Layout>
    )
}

export default About