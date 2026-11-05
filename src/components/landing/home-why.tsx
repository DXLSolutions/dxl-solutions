import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { PointerGlow } from '@/components/motion/pointer-glow'
import { FocusProbe } from '@/components/motion/focus-probe'
import { SectionHeading } from '@/components/generals/section-heading'
import { Asterisk } from '@/components/generals/logo'
import { reasons } from '@/constants/company'

import {
    motion,
    useMotionTemplate,
    useScroll,
    useTransform
} from 'motion/react'

export const HomeWhy: FC = (): ReactNode => {
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const rotate = useTransform(scrollYProgress, [0, 1], [-60, 200])
    const y = useTransform(scrollYProgress, [0, 1], [120, -120])
    const { scrollYProgress: unfold } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] })
    const insetX = useTransform(unfold, [0, 1], [6, 0])
    const radius = useTransform(unfold, [0, 1], [40, 0])
    const clipPath = useMotionTemplate`inset(0% ${insetX}% 0% ${insetX}% round ${radius}px)`

    /* The bone panel opens from a rounded card to full bleed as it scrolls in, echoing the closing call to action. */
    return (
        <motion.section ref={ref} id='why' className='relative overflow-hidden bg-bone py-24 text-void md:py-36' style={{ clipPath }}>
            <div aria-hidden className='blueprint-grid-dark pointer-events-none absolute inset-0' />

            <motion.div
                aria-hidden
                className='pointer-events-none absolute -right-[14vw] top-[6%] w-[44vw] max-w-[620px] text-ignition/20 will-change-transform'
                style={{ rotate, y }}
            >
                <Asterisk className='h-auto w-full' />
            </motion.div>

            <div className='shell relative'>
                <SectionHeading
                    scramble
                    tone='light'
                    index='04'
                    label="Why DXL Solutions"
                    title="We did it for ourselves before we offered it to you."
                    intro="We built DXL's own brand, platforms and marketing in house. Now that same team works for companies that want one accountable partner instead of a chain of freelancers and agencies."
                />

                <Stagger as='ol' interval={0.1} className='mt-16 border-t border-void/15 md:mt-24'>
                    {reasons.map((reason, index) => (
                        <StaggerItem key={reason.title} as='li' className='group group/focus relative overflow-hidden border-b border-void/15'>
                            <FocusProbe />
                            <span aria-hidden className='absolute inset-0 origin-bottom scale-y-0 bg-void transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 max-lg:group-data-[focus=on]/focus:scale-y-100' />
                            <PointerGlow size={420} color='rgba(255, 56, 0, 0.22)' />
                            <span aria-hidden className='absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-ignition transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[focus=on]/focus:scale-x-100 md:hidden' />

                            <div className='relative grid gap-3 py-8 max-md:grid-cols-[2.25rem_1fr] max-md:gap-x-3 max-md:gap-y-3 max-md:px-4 max-md:py-7 transition-colors duration-500 group-hover:text-bone max-lg:group-data-[focus=on]/focus:text-bone md:grid-cols-12 md:items-center md:gap-8 md:px-4 md:py-10'>
                                <span className='font-mono text-sm font-semibold max-md:hidden md:col-span-1'>
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <span aria-hidden className='flex flex-col items-center gap-1.5 pt-1 md:hidden'>
                                    <Asterisk className='size-6 text-ignition transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[focus=on]/focus:rotate-90 group-data-[focus=on]/focus:scale-110' />
                                    <span className='font-mono text-[10px] font-semibold tracking-[0.12em] opacity-60'>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                </span>

                                <h3 className='text-[clamp(1.6rem,3vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.035em] md:col-span-6'>
                                    {reason.title}
                                </h3>

                                <p className='max-w-xl leading-relaxed text-void/70 max-md:col-start-2 max-md:text-[0.95rem] transition-colors duration-500 group-hover:text-bone/70 max-lg:group-data-[focus=on]/focus:text-bone/70 md:col-span-5'>
                                    {reason.text}
                                </p>
                            </div>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </motion.section>
    )
}
