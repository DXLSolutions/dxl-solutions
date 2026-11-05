import type { FC, ReactNode } from 'react'

import { useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { EASE_OUT } from '@/lib/motion'
import { RollText } from '@/components/motion/roll-text'
import { TransitionLink } from '@/components/motion/page-transition'
import { Asterisk, LogoLockup, SLTag } from '@/components/generals/logo'
import { services } from '@/constants/services'
import { missionLines } from '@/constants/company'

import {
    motion,
    stagger,
    useScroll,
    useTransform
} from 'motion/react'

import {
    scrollToTarget,
    useSmoothScroll
} from '@/components/motion/smooth-scroll'

import {
    emailLink,
    siteConfig,
    whatsappLink
} from '@/constants/site'

interface FooterLink {
    label: string
    href: string
}

const studioLinks: FooterLink[] = [
    { label: "Work", href: '/work' },
    { label: "About", href: '/about' },
    { label: "Contact", href: '/contact' },
    { label: "Privacy", href: '/privacy' }
]

const WORDMARK = ['[', 'S', '*', 'L', 'U', 'T', 'I', 'O', 'N', 'S', ']']

const FooterHeading: FC<{ children: string }> = ({ children }): ReactNode => {
    return (
        <h2 className='font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ash'>
            {children}
        </h2>
    )
}
const FooterAnchor: FC<FooterLink> = ({ label, href }): ReactNode => {
    const external = /^(https?:|mailto:)/.test(href)
    const className = 'group inline-flex text-[15px] text-bone/80 transition-colors duration-300 hover:text-bone'

    if (external) {
        const opensTab = href.startsWith('http')

        return (
            <a
                href={href}
                target={opensTab ? '_blank' : undefined}
                rel={opensTab ? 'noopener noreferrer' : undefined}
                className={className}
            >
                <RollText text={label} />
            </a>
        )
    }

    return (
        <TransitionLink href={href} className={className}>
            <RollText text={label} />
        </TransitionLink>
    )
}

const FooterWordmark: FC = (): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
    const rotate = useTransform(scrollYProgress, [0, 1], [-180, 0])

    return (
        <motion.div
            ref={ref}
            aria-hidden
            className='shell flex select-none justify-between font-mono text-[13.4vw] font-extrabold leading-[0.82] text-bone 2xl:text-[192px]'
            initial='hidden'
            whileInView='show'
            viewport={{ once: true, amount: 0.35 }}
            variants={{ hidden: {}, show: { transition: { delayChildren: stagger(0.05) } } }}
        >
            {WORDMARK.map((character, index) => (
                <span key={index} className='block overflow-hidden pb-[0.04em]'>
                    <motion.span
                        className='block'
                        variants={{
                            hidden: { y: '105%' },
                            show: { y: '0%', transition: { duration: 1.1, ease: EASE_OUT } }
                        }}
                    >
                        {character === '*'
                            ? (
                                <span className='relative inline-block'>
                                    <span className='invisible'>
                                        O
                                    </span>
                                    <motion.span
                                        className='absolute inset-0 flex items-center justify-center text-ignition will-change-transform'
                                        style={{ rotate }}
                                    >
                                        <Asterisk className='h-[0.62em] w-[0.62em] animate-[spin_8s_linear_infinite]' />
                                    </motion.span>
                                </span>
                            )
                            : character}
                    </motion.span>
                </span>
            ))}
        </motion.div>
    )
}

export const Footer: FC = (): ReactNode => {
    const lenis = useSmoothScroll()

    return (
        <footer className='relative overflow-hidden border-t border-border bg-void pt-20 md:pt-28'>
            <div aria-hidden className='pointer-events-none absolute -left-40 top-10 size-[34rem] rounded-full bg-ignition/10 blur-[140px]' />

            <div className='shell relative'>
                <div className='grid gap-14 lg:grid-cols-12'>
                    <div className='lg:col-span-5'>
                        <LogoLockup className='h-auto w-32 text-bone md:w-36' />

                        <p className='mt-8 max-w-sm text-lg leading-relaxed text-bone/70'>
                            Brand, product and growth for companies in the UK, the Gulf, the US and Pakistan.
                        </p>

                        <p className='mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                            DXL Solutions, part of DXL. Karachi, Pakistan.
                        </p>
                    </div>

                    <nav aria-label='Footer' className='grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7'>
                        <div className='flex flex-col gap-5'>
                            <FooterHeading>
                                Services
                            </FooterHeading>
                            <ul className='flex flex-col gap-3'>
                                {services.map(service => (
                                    <li key={service.slug}>
                                        <FooterAnchor label={service.title} href={`/services/${service.slug}`} />
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className='flex flex-col gap-5'>
                            <FooterHeading>
                                Studio
                            </FooterHeading>
                            <ul className='flex flex-col gap-3'>
                                {studioLinks.map(link => (
                                    <li key={link.href}>
                                        <FooterAnchor {...link} />
                                    </li>
                                ))}
                            </ul>
                        </div>

 <div className='col-span-2 flex flex-col gap-5 sm:col-span-1'>
                            <FooterHeading>
                                Contact
                            </FooterHeading>
                            <ul className='flex flex-col gap-3'>
                                <li>
                                    <FooterAnchor label={siteConfig.email} href={emailLink} />
                                </li>
                                <li>
                                    <FooterAnchor label="WhatsApp" href={whatsappLink} />
                                </li>
                                <li className='text-[15px] text-bone/60'>
                                    {siteConfig.location}
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>

                <ol className='mt-20 grid gap-6 border-t border-border pt-8 sm:grid-cols-3'>
                    {missionLines.map(line => (
                        <li key={line.index} className='font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ash'>
                            <span className='text-ignition'>
                                {line.index}
                            </span>
                            {' / '}
                            <span className='text-bone'>
                                {line.title}
                            </span>
                            {' — '}
                            {line.text}
                        </li>
                    ))}
                </ol>
            </div>
            <div className='mt-16 md:mt-24'>
                <FooterWordmark />
            </div>

            <div className='shell mt-6 flex flex-col gap-4 border-t border-border py-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ash sm:flex-row sm:items-center sm:justify-between'>
                <div className='group/tag flex items-center gap-3'>
                    <SLTag
                        tone='ignition'
                        letters='fill-void'
                        asteriskClassName='animate-[spin_6s_linear_infinite]'
                        className='h-6 w-auto shrink-0'
                    />
                    <p suppressHydrationWarning>
                        © {new Date().getFullYear()} DXL Solutions. All rights reserved.
                    </p>
                </div>

                <p className='hidden md:block'>
                    A part of the DXL family.
                </p>

                <button
                    type='button'
                    onClick={() => scrollToTarget(lenis, 0)}
                    className='group inline-flex items-center gap-3 self-start text-bone sm:self-auto'
                >
                    <RollText text="Back to top" />
                    <span aria-hidden className='flex size-8 items-center justify-center border border-bone/25 transition-colors duration-500 group-hover:border-ignition group-hover:bg-ignition group-hover:text-void'>
                        <ArrowUp className='size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5' />
                    </span>
                </button>
            </div>
        </footer>
    )
}