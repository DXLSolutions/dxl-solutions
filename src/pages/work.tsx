import type { FC, ReactNode } from 'react'

import { Fragment } from 'react'
import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { PageHero } from '@/components/generals/page-hero'
import { CtaSection } from '@/components/generals/cta-section'
import { WorkIndex } from '@/components/landing/work-index'
import { LiveShowcase } from '@/components/landing/work-live'
import { ProjectInterlude } from '@/components/landing/work-interlude'
import { liveProjects } from '@/constants/work'

const Work: FC = (): ReactNode => {
    return (
        <Layout>
            <Seo
                title="Work"
                description="Client work from DXL Solutions: the brand and website for DXL Academy in Karachi, the website and shop for Lanka Coffee in the Netherlands, the brand identity for Mandarin Kitchen, the website for Axelerate Engineering in Dubai, the drops for Breakout Pakistan, and the PGBX gold and silver app."
            />

            <PageHero
                label="Work"
                title="Real work, live for real clients."
                intro="DXL Academy, Lanka Coffee and Axelerate Engineering are live, PGBX puts gold and silver in a phone, and Mandarin Kitchen and Breakout Pakistan carry identities we built."
                accents={{ real: 'text-ignition' }}
                footer={<WorkIndex />}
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

            <CtaSection
                title="Your brief, answered for real."
                text="Every project is scoped and quoted after a short call. Tell us what you are planning."
            />
        </Layout>
    )
}

export default Work
