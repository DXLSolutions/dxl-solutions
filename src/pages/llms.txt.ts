import type { GetServerSideProps } from 'next'

import { absoluteUrl } from '@/lib/schema'
import { companyFaqs } from '@/constants/faqs'
import { liveProjects } from '@/constants/work'
import { services } from '@/constants/services'
import { siteConfig } from '@/constants/site'

/* A plain text summary of the site for AI assistants (llmstxt.org), built from the same content as the pages. */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
    const lines = [
        `# ${siteConfig.name}`,
        '',
        `> ${siteConfig.description}`,
        '',
        `- Location: ${siteConfig.location}`,
        `- Email: ${siteConfig.email}`,
        `- WhatsApp: ${siteConfig.whatsappDisplay}`,
        '',
        '## Services',
        '',
        ...services.map(service => `- [${service.title}](${absoluteUrl(`/services/${service.slug}`)}): ${service.summary}`),
        '',
        '## Client work',
        '',
        ...liveProjects.map(project => `- [${project.name}](${absoluteUrl('/work')}#${project.slug}) (${project.location}): ${project.brief}`),
        '',
        '## Company',
        '',
        `- [About](${absoluteUrl('/about')}): the team, how it works and how a project starts`,
        `- [Contact](${absoluteUrl('/contact')}): send a project brief`,
        '',
        '## Questions and answers',
        '',
        ...companyFaqs.flatMap(faq => [`### ${faq.question}`, '', faq.answer, ''])
    ]

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800')
    res.end(lines.join('\n'))

    return { props: {} }
}

const Llms = (): null => null

export default Llms
