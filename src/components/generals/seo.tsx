import Head from 'next/head'

import type { FC, ReactNode } from 'react'
import type { SeoProps } from '@/types'

import { useRouter } from 'next/router'
import { pageSeo } from '@/constants/seo'
import { routeLabels, siteConfig } from '@/constants/site'
import { absoluteUrl, pageSchema } from '@/lib/schema'

const GEO_POSITION = `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`

export const Seo: FC<SeoProps> = ({
    title,
    description,
    ogImage = '/images/og-image.png',
    schema = []
}): ReactNode => {
    const path = useRouter().asPath.split(/[?#]/)[0].replace(/(.)\/+$/, '$1')
    const page = pageSeo[path]
    const pageTitle = page?.title ?? (title ? `${title} - ${siteConfig.name}` : siteConfig.name)
    const pageDescription = page?.description ?? description ?? siteConfig.description
    const url = absoluteUrl(path)
    const image = absoluteUrl(ogImage)
    const segments = path.split('/').filter(Boolean)

    const crumbs = ['/', ...segments.map((_, index) => `/${segments.slice(0, index + 1).join('/')}`)].map(crumb => ({
        name: routeLabels[crumb] ?? title ?? siteConfig.name,
        path: crumb
    }))

    const graph = {
        '@context': 'https://schema.org',
        '@graph': [...pageSchema({ path, title: pageTitle, description: pageDescription, image, crumbs }), ...schema]
    }

    return (
        <Head>
            <title>
                {pageTitle}
            </title>

            <meta name='description' content={pageDescription} />
            {page?.keywords && <meta name='keywords' content={page.keywords.join(', ')} />}
            <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' />
            <link rel='canonical' href={url} />

            <meta property='og:site_name' content={siteConfig.name} />
            <meta property='og:locale' content='en_GB' />
            <meta property='og:title' content={pageTitle} />
            <meta property='og:description' content={pageDescription} />
            <meta property='og:type' content='website' />
            <meta property='og:url' content={url} />
            <meta property='og:image' content={image} />
            <meta property='og:image:alt' content={`${siteConfig.name} S*L brand tag`} />
            {ogImage === '/images/og-image.png' && <meta property='og:image:width' content='1200' />}
            {ogImage === '/images/og-image.png' && <meta property='og:image:height' content='630' />}

            <meta name='twitter:card' content='summary_large_image' />
            <meta name='twitter:title' content={pageTitle} />
            <meta name='twitter:description' content={pageDescription} />
            <meta name='twitter:image' content={image} />
            <meta name='twitter:image:alt' content={`${siteConfig.name} S*L brand tag`} />

            <meta name='geo.region' content='PK-SD' />
            <meta name='geo.placename' content='Karachi' />
            <meta name='geo.position' content={GEO_POSITION} />
            <meta name='ICBM' content={GEO_POSITION.replace(';', ', ')} />

            <script
                key='page-schema'
                type='application/ld+json'
                dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
            />
        </Head>
    )
}
