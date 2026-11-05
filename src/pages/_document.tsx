import type { FC, ReactNode } from 'react'

import {
    Html,
    Head,
    Main,
    NextScript
} from 'next/document'

const Document: FC = (): ReactNode => {
    return (
        <Html lang='en'>
            <Head>
                <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
                <link rel='icon' href='/favicon-180.png' type='image/png' sizes='180x180' />
                <link rel='shortcut icon' href='/favicon-180.png' />
                <link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
                <link rel='mask-icon' href='/favicon.svg' color='#ff3800' />
                <link rel='manifest' href='/site.webmanifest' />
                <meta name='msapplication-TileColor' content='#0e0e0e' />
                <meta name='msapplication-config' content='/browserconfig.xml' />
                <meta name='apple-mobile-web-app-title' content='DXL Solutions' />
                <meta name='theme-color' content='#0e0e0e' />
                <meta name='color-scheme' content='dark' />
            </Head>

            <body className='min-h-full flex flex-col'>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}

export default Document
