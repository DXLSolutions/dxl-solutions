import type { FC, ReactNode } from 'react'

import Head from 'next/head'
import { Layout } from '@/components/generals/layout'
import { ButtonLink } from '@/components/generals/button-link'
import { Asterisk, SLTag } from '@/components/generals/logo'
import { emailLink, siteConfig } from '@/constants/site'

const ServerError: FC = (): ReactNode => {
    return (
        <Layout>
            <Head>
                <title>
                    {`Something went wrong - ${siteConfig.name}`}
                </title>
                <meta name='robots' content='noindex' />
            </Head>

            <section id='server-error' className='relative flex min-h-svh items-center overflow-hidden pb-20 pt-32'>
                <div aria-hidden className='blueprint-grid edge-fade-radial pointer-events-none absolute inset-0' />

                <div className='shell relative'>
                    <div aria-hidden className='mb-10 w-24 -rotate-6 md:w-32'>
                        <SLTag tone='ignition' letters='fill-void' asteriskClassName='animate-spin-slow' className='h-auto w-full' />
                    </div>

                    <p className='flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ash'>
                        <Asterisk className='size-3.5 animate-spin-slow text-ignition' />
                        Error 500 / System fault
                    </p>

                    <h1 className='mt-8 max-w-[14ch] text-[clamp(3rem,9vw,8.6rem)] font-semibold leading-[0.9] tracking-[-0.055em]'>
                        Something went wrong.
                    </h1>

                    <p className='mt-8 max-w-lg text-lg leading-relaxed text-bone/70 md:text-xl'>
                        A system on our side failed. Please try again in a moment. If it keeps happening, email us at {siteConfig.email}.
                    </p>

                    <div className='mt-10 flex flex-wrap gap-3'>
                        <ButtonLink href='/' size='lg'>
                            Back to home
                        </ButtonLink>
                        <ButtonLink href={emailLink} variant='outline' size='lg' icon='mail'>
                            Email us
                        </ButtonLink>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default ServerError
