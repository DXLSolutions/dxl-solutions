import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Asterisk } from '@/components/generals/logo'
import { VelocityMarquee } from '@/components/motion/marquee'
import { capabilities } from '@/constants/company'

const MISSION_WORDS = [
    "Blueprint",
    "Assembly",
    "Launch",
    "Stay in orbit",
    "Strategy",
    "Design",
    "Engineering",
    "Marketing"
]

/* Two crossed tapes: capabilities on ignition, the mission sequence on bone. Both react to scroll speed. */
export const HomeTicker: FC = (): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const boneRotate = useTransform(scrollYProgress, [0, 1], [7, -1])
    const orangeRotate = useTransform(scrollYProgress, [0, 1], [-7, 1])

    return (
        <section id='capabilities' aria-label='What we make' className='relative z-10 py-10 md:py-16'>
            <ul className='sr-only'>
                {capabilities.map(capability => (
                    <li key={capability}>
                        {capability}
                    </li>
                ))}
            </ul>

            <div ref={ref} aria-hidden className='relative h-[clamp(16rem,30vw,26rem)]'>
                <motion.div
                    className='group absolute inset-x-[-6%] top-[26%] z-0 -translate-y-1/2 bg-bone py-3 text-void shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] transition-[z-index] hover:z-20 md:py-4 will-change-transform'
                    style={{ rotate: boneRotate }}
                >
                    <VelocityMarquee baseVelocity={-2.2} skew={false}>
                        {[...MISSION_WORDS, ...MISSION_WORDS].map((word, index) => (
                            <span key={index} className='flex items-center gap-6 px-6 font-mono text-[12px] font-semibold uppercase tracking-[0.24em] md:text-sm'>
                                {word}
                                <Asterisk className='size-3 text-ignition' />
                            </span>
                        ))}
                    </VelocityMarquee>
                </motion.div>

                <motion.div
                    className='absolute inset-x-[-6%] top-[64%] z-10 -translate-y-1/2 bg-ignition py-4 text-void shadow-[0_40px_90px_-30px_rgba(255,56,0,0.55)] md:py-6 will-change-transform'
                    style={{ rotate: orangeRotate }}
                >
                    <VelocityMarquee baseVelocity={0.8} boost={1}>
                        {capabilities.map(capability => (
                            <span key={capability} className='flex items-center'>
                                <span /* DXL CHANGE: naya font (sirf ye ek line) */ className='px-5 font-heading text-[clamp(2.1rem,5.6vw,5.2rem)] font-semibold uppercase leading-none tracking-[-0.035em] md:px-8'>
                                    {capability}
                                </span>
                                <Asterisk className='size-[clamp(1.1rem,2.4vw,2.2rem)] shrink-0' />
                            </span>
                        ))}
                    </VelocityMarquee>
                </motion.div>
            </div>
        </section>
    )
}
