import type { FC, ReactNode } from 'react'

import { Fragment } from 'react'
import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { PageHero } from '@/components/generals/page-hero'
import { CtaSection } from '@/components/generals/cta-section'
import { WorkDirectory } from '@/components/landing/work-directory'
import { WorkCases } from '@/components/landing/work-cases'
import { LiveShowcase } from '@/components/landing/work-live'
import { ProjectInterlude } from '@/components/landing/work-interlude'
import { liveProjects } from '@/constants/work'

const Work: FC = (): ReactNode => {
    return (
        <Layout>
            <Seo
                title="Work"
                description="Client work from DXL Solutions: websites for DXL Academy, Kartz.pk (a Shopify store with its own instalment app, Kartz Installment), Lanka Coffee and Axelerate Engineering, the PGBX gold and silver app, brand identities for Mandarin Kitchen, Breakout Pakistan, Burger Cult and Concrete Chilli, and event campaigns such as Archives."
            />

            <PageHero
                label="Work"
                title="Real work, live for real clients."
                intro="Websites, apps, brand identities and social media for clients in Pakistan, the Netherlands and the UAE. Filter by what you need, or open any project to see the work."
                accents={{ real: 'text-ignition' }}
                footer={<WorkDirectory />}
            />

            {liveProjects.map((project, index) => (
                <Fragment key={project.slug}>
                    {index > 0 && (
                        <ProjectInterlude
                            from={liveProjects[index - 1]}
                            to={project}
                            total={liveProjects.length}
                            variant={index - 1}
                        />
                    )}
                    <LiveShowcase study={project} variant={index} />
                </Fragment>
            ))}

            <WorkCases />

            <CtaSection
                title="Your brief, answered for real."
                text="Every project is scoped and quoted after a short call. Tell us what you are planning."
            />
        </Layout>
    )
}

export default Work
