import type { Faq, SchemaNode, WorkStudy } from '@/types'

import { siteConfig } from '@/constants/site'

export const absoluteUrl = (path: string): string => {
    return path.startsWith('http') ? path : `${siteConfig.url}${path === '/' ? '/' : path.replace(/\/+$/, '')}`
}

export const organizationId = `${siteConfig.url}/#organization`

const websiteId = `${siteConfig.url}/#website`

/* A plain Organization: a ProfessionalService needs its address, which only the home page schema carries. */
export const organizationRef: SchemaNode = {
    '@type': 'Organization',
    '@id': organizationId,
    'name': siteConfig.name,
    'url': absoluteUrl('/')
}

const PAGE_TYPES: Record<string, string> = {
    '/about': 'AboutPage',
    '/contact': 'ContactPage',
    '/services': 'CollectionPage',
    '/work': 'CollectionPage'
}

interface PageSchemaInput {
    path: string
    title: string
    description: string
    image: string
    crumbs: { name: string, path: string }[]
}

/* The page, the site it belongs to and the trail that leads to it. */
export const pageSchema = ({ path, title, description, image, crumbs }: PageSchemaInput): SchemaNode[] => {
    const url = absoluteUrl(path)
    const nodes: SchemaNode[] = [
        {
            '@type': 'WebSite',
            '@id': websiteId,
            'url': absoluteUrl('/'),
            'name': siteConfig.name,
            'inLanguage': 'en',
            'publisher': organizationRef
        },
        {
            '@type': PAGE_TYPES[path] ?? 'WebPage',
            '@id': `${url}#webpage`,
            'url': url,
            'name': title,
            'description': description,
            'inLanguage': 'en',
            'primaryImageOfPage': { '@type': 'ImageObject', 'url': image },
            'isPartOf': { '@id': websiteId },
            'about': { '@id': organizationId },
            ...(crumbs.length > 1 && { 'breadcrumb': { '@id': `${url}#breadcrumb` } })
        }
    ]

    if (crumbs.length > 1) {
        nodes.push({
            '@type': 'BreadcrumbList',
            '@id': `${url}#breadcrumb`,
            'itemListElement': crumbs.map((crumb, index) => ({
                '@type': 'ListItem',
                'position': index + 1,
                'name': crumb.name,
                'item': absoluteUrl(crumb.path)
            }))
        })
    }

    return nodes
}

/* Only for questions that are visible on the same page. */
export const faqSchema = (path: string, faqs: Faq[]): SchemaNode => ({
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    'mainEntity': faqs.map(faq => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': { '@type': 'Answer', 'text': faq.answer }
    }))
})

export const workSchema = (projects: WorkStudy[]): SchemaNode => ({
    '@type': 'ItemList',
    '@id': `${absoluteUrl('/work')}#projects`,
    'name': `Client work by ${siteConfig.name}`,
    'itemListElement': projects.map((project, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'item': {
            '@type': 'CreativeWork',
            '@id': `${absoluteUrl('/work')}#${project.slug}`,
            'url': `${absoluteUrl('/work')}#${project.slug}`,
            'name': project.name,
            'description': project.brief,
            'genre': project.sector,
            'image': absoluteUrl(project.photo.src),
            'creator': { '@id': organizationId },
            ...(project.live?.url && { 'sameAs': project.live.url })
        }
    }))
})
