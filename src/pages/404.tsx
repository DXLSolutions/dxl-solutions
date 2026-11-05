import type { FC, ReactNode } from 'react'

import Head from 'next/head'
import { motion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'
import { Layout } from '@/components/generals/layout'
import { ButtonLink } from '@/components/generals/button-link'
import { Asterisk, SLTag, XMarkOutline } from '@/components/generals/logo'
import { SplitReveal } from '@/components/motion/split-reveal'
import { usePageReady } from '@/components/motion/page-transition'
import { siteConfig } from '@/constants/site'

const NotFound: FC = (): ReactNode => {
    const ready = usePageReady()

    return (
        <Layout>
            <Head>
                <title>
                    {`Page not found - ${siteConfig.name}`}
                </title>
                <meta name='robots' content='noindex' />
            </Head>

            <section id='not-found' className='relative flex min-h-svh items-center overflow-hidden pb-20 pt-32'>
                <div aria-hidden className='blueprint-grid edge-fade-radial pointer-events-none absolute inset-0' />

                <motion.div
                    aria-hidden
                    className='pointer-events-none absolute left-1/2 top-1/2 w-[120vw] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 text-bone/[0.06]'
                    animate={{ rotate: 360 }}
                    transition={{ duration: 120, ease: 'linear', repeat: Infinity }}
                >
                    <XMarkOutline className='h-auto w-full' />
                </motion.div>

                <div className='shell relative'>
                    <motion.div
                        aria-hidden
                        className='mb-10 w-24 md:w-32'
                        initial={{ opacity: 0, y: 30, rotate: -14 }}
                        animate={ready ? { opacity: 1, y: 0, rotate: -6 } : { opacity: 0, y: 30, rotate: -14 }}
                        transition={{ duration: 1.1, ease: EASE_OUT }}
                    >
                        <div className='animate-float'>
                            <SLTag tone='ignition' letters='fill-void' asteriskClassName='animate-spin-slow' className='h-auto w-full' />
                        </div>
                    </motion.div>

                    <motion.p
                        className='flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ash'
                        initial={{ opacity: 0, y: 16 }}
                        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        transition={{ duration: 0.8, ease: EASE_OUT }}
                    >
                        <Asterisk className='size-3.5 animate-spin-slow text-ignition' />
                        Error 404 / Signal lost
                    </motion.p>
                      <SplitReveal
                        as='h1'
                        text="Lost in orbit."
                        play={ready}
                        delay={0.1}
                        accents={{ orbit: 'text-ignition' }}
                        className='mt-8 text-[clamp(3.4rem,11vw,11rem)] font-semibold leading-[0.88] tracking-[-0.06em]'
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                        transition={{ duration: 1, delay: 0.5, ease: EASE_OUT }}
                    >
                        <p className='mt-8 max-w-lg text-lg leading-relaxed text-bone/70 md:text-xl'>
                            This page drifted out of range, or it never existed. Head back to base, or tell us what you are building.
                        </p>

                        <div className='mt-10 flex flex-wrap gap-3'>
                            <ButtonLink href='/' size='lg' magnetic>
                                Back to home
                            </ButtonLink>
                            <ButtonLink href='/contact' variant='outline' size='lg'>
                                Start a project
                            </ButtonLink>
                        </div>
                    </motion.div>
                </div>
            </section>
        </Layout>
    )
}

export default NotFound