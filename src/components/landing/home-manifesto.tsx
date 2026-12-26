import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Reveal } from '@/components/motion/reveal'
import { PointerGlow } from '@/components/motion/pointer-glow'
import { FocusProbe } from '@/components/motion/focus-probe'
import { ScrollHighlight } from '@/components/motion/scroll-highlight'
import { SectionLabel } from '@/components/generals/section-heading'
import { Asterisk } from '@/components/generals/logo'
import { missionLines } from '@/constants/company'

const STATEMENT = "IT solutions for companies that intend to go further. We built DXL's own brand, platforms and marketing in house. Now the same senior team builds web, apps, ecommerce, AI and brand for you."

export const HomeManifesto: FC = (): ReactNode => {
    const railRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: railRef, offset: ['start 0.9', 'end 0.6'] })
    const railScale = useTransform(scrollYProgress, [0, 1], [0, 1])

    return (
        <section id='manifesto' className='relative py-28 md:py-48'>
            <div className='shell'>
                <Reveal y={16}>
                    <SectionLabel label="The studio" scramble />
                </Reveal>

                <ScrollHighlight
                    text={STATEMENT}
                    accents={['further']}
                    /* DXL CHANGE: naya font (sirf ye ek line) */ className='mt-10 max-w-[24ch] font-heading text-[clamp(2.1rem,4.9vw,5rem)] font-semibold leading-[1.02] tracking-[-0.045em]'
                />

                <div ref={railRef} className='relative mt-20 md:mt-28'>
                    <motion.span
                        aria-hidden
                        className='absolute inset-x-0 top-0 z-10 hidden h-[2px] origin-left bg-ignition md:block'
                        style={{ scaleX: railScale }}
                    />

                    <ol className='grid gap-px border border-border bg-border md:grid-cols-3'>
                        {missionLines.map((line, index) => (
                            <Reveal key={line.index} as='li' delay={index * 0.12} className='group group/focus relative overflow-hidden bg-void p-6 md:p-8 lg:p-10'>
                                <FocusProbe />
                                <span aria-hidden className='absolute inset-0 origin-bottom scale-y-0 bg-graphite transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 max-lg:group-data-[focus=on]/focus:scale-y-100' />
                                <PointerGlow />

                                <div className='relative'>
                                    <div className='flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-ash'>
                                        <span>
                                            <span className='text-ignition'>
                                                {line.index}
                                            </span>
                                            {' / Stage'}
                                        </span>
                                        <Asterisk className='size-3.5 text-bone/40 transition-transform duration-700 group-hover:rotate-90 group-hover:text-ignition max-lg:group-data-[focus=on]/focus:rotate-90 max-lg:group-data-[focus=on]/focus:text-ignition' />
                                    </div>

                                    <h3 className='mt-14 text-[clamp(2rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] md:mt-20'>
                                        {line.title}
                                    </h3>

                                    <p className='mt-3 font-mono text-[12px] uppercase tracking-[0.18em] text-bone/60'>
                                        {line.text}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </ol>
                </div>

                <Reveal delay={0.2} className='mt-6'>
                    <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                        A part of the DXL family.
                    </p>
                </Reveal>
            </div>
        </section>
    )
}
