import type { FC, ReactNode } from 'react'

import { motion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'
import { ArrowLink, ButtonLink } from '@/components/generals/button-link'

const rise = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE_OUT }
})

/* One sentence, a short line under it and two ways in. The space around it does the rest. */
export const HomeHero: FC = (): ReactNode => {
    return (
        <section id='hero' className='shell flex min-h-[92svh] flex-col justify-between pb-16 pt-32 md:pb-24 md:pt-40'>
            <motion.div className='flex justify-between gap-6 text-[14px] text-ash' {...rise(0)}>
                <p>
                    Design and development studio
                </p>
                <p className='text-right'>
                    Karachi, working worldwide
                </p>
            </motion.div>

            <div className='py-20 md:py-28'>
                <motion.h1
                    className='max-w-[14ch] text-[clamp(2.9rem,8.4vw,9rem)] font-medium leading-[0.92]'
                    {...rise(0.1)}
                >
                    Built for brands that intend to go further<span className='text-ignition'>.</span>
                </motion.h1>
            </div>

            <motion.div className='flex flex-col gap-10 md:flex-row md:items-end md:justify-between' {...rise(0.25)}>
                <p className='max-w-md text-lg leading-relaxed text-bone/65'>
                    Websites, apps, brands and campaigns, made by one senior team for companies in the UK, the Gulf, the US and Pakistan.
                </p>

                <div className='flex flex-wrap items-center gap-8'>
                    <ArrowLink href='/work'>
                        See the work
                    </ArrowLink>
                    <ButtonLink href='/contact' size='lg'>
                        Start a project
                    </ButtonLink>
                </div>
            </motion.div>
        </section>
    )
}
