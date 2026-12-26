import type { FC, PointerEvent, ReactNode } from 'react'
import type { ServiceSlug } from '@/types'

import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { TransitionLink } from '@/components/motion/page-transition'
import { ServiceWork } from '@/components/landing/service-work'
import { services } from '@/constants/services'

import {
    motion,
    useMotionValue,
    useSpring
} from 'motion/react'

const PREVIEW_TONES: Record<ServiceSlug, string> = {
    web: 'bg-graphite',
    apps: 'bg-bone',
    ecommerce: 'bg-graphite',
    ai: 'theme-dark bg-[#141414] ring-1 ring-inset ring-bone/10',
    marketing: 'on-ignition bg-ignition',
    brand: 'theme-dark bg-[#141414] ring-1 ring-inset ring-bone/10'
}

/* Large service rows. On desktop a live preview of each discipline follows the pointer. */
export const ServicesIndex: FC = (): ReactNode => {
    const wrapRef = useRef<HTMLDivElement>(null)
    const [hovered, setHovered] = useState<ServiceSlug | null>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, { stiffness: 170, damping: 22, mass: 0.6 })
    const springY = useSpring(y, { stiffness: 170, damping: 22, mass: 0.6 })

    const handleMove = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse' || !wrapRef.current) return

        const rect = wrapRef.current.getBoundingClientRect()

        x.set(event.clientX - rect.left)
        y.set(event.clientY - rect.top)
    }

    return (
        <section id='disciplines' className='relative overflow-x-clip py-16 md:py-24'>
            <div className='shell'>
                <div
                    ref={wrapRef}
                    className='relative'
                    onPointerMove={handleMove}
                    onPointerLeave={() => setHovered(null)}
                >
                    <Stagger as='ul' interval={0.1} className='border-t border-border'>
                        {services.map(service => (
                            <StaggerItem key={service.slug} as='li' y={40} className='group relative border-b border-border'>
                                <TransitionLink
                                    href={`/services/${service.slug}`}
                                    onPointerEnter={() => setHovered(service.slug)}
                                    onFocus={() => setHovered(service.slug)}
                                    onBlur={() => setHovered(null)}
                                    className='relative block overflow-hidden'
                                >
                                    <span aria-hidden className='absolute inset-0 origin-bottom scale-y-0 bg-ignition transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 group-focus-within:scale-y-100' />

                                    <div className='relative grid gap-6 py-10 transition-colors duration-500 group-hover:text-void group-focus-within:text-void md:grid-cols-12 md:items-start md:px-4 md:py-14'>
                                        <span className='font-mono text-sm font-semibold md:col-span-1 md:pt-3'>
                                            {service.index}
                                        </span>

                                        <h2 className='text-[clamp(2.2rem,4.8vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 md:col-span-5'>
                                            {service.title}
                                        </h2>

                                        <div className='md:col-span-5 md:pt-2'>
                                            <p className='text-lg leading-relaxed text-bone/70 transition-colors duration-500 group-hover:text-void/80 group-focus-within:text-void/80'>
                                                {service.summary}
                                            </p>
                                            <ul className='mt-5 flex flex-wrap gap-2'>
                                                {service.bullets.map(bullet => (
                                                    <li key={bullet} className='border border-current/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] opacity-80'>
                                                        {bullet}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <span aria-hidden className='flex md:col-span-1 md:justify-end md:pt-2'>
                                            <span className='flex size-12 items-center justify-center border border-current/25 transition-colors duration-500 group-hover:border-void group-hover:bg-void group-hover:text-ignition'>
                                                <ArrowUpRight className='size-5 transition-transform duration-500 group-hover:rotate-45' />
                                            </span>
                                        </span>
                                    </div>
                                </TransitionLink>
                            </StaggerItem>
                        ))}
                    </Stagger>

                    <motion.div
                        aria-hidden
                        className='pointer-events-none absolute left-0 top-0 z-20 hidden lg:block'
                        style={{ x: springX, y: springY }}
                    >
                        <motion.div
                            className='relative h-[260px] w-[340px] translate-x-[12%] -translate-y-[55%] xl:h-[300px] xl:w-[400px]'
                            initial={false}
                            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7, rotate: hovered ? -3 : 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {services.map(service => (
                                <div
                                    key={service.slug}
                                    className={cn(
                                        'chamfer absolute inset-0 p-4 shadow-2xl transition-opacity duration-300 [--chamfer:18px]',
                                        PREVIEW_TONES[service.slug],
                                        hovered === service.slug ? 'opacity-100' : 'opacity-0'
                                    )}
                                >
                                    <ServiceWork slug={service.slug} className='size-full' />
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
