import type { FC, ReactNode } from 'react'

import { Seo } from '@/components/generals/seo'
import { Layout } from '@/components/generals/layout'
import { PageHero } from '@/components/generals/page-hero'
import { Reveal } from '@/components/motion/reveal'
import { TransitionLink } from '@/components/motion/page-transition'

import {
    emailLink,
    siteConfig,
    whatsappLink
} from '@/constants/site'

interface PolicySection {
    id: string
    title: string
    paragraphs: string[]
}

const SECTIONS: PolicySection[] = [
    {
        id: 'who-we-are',
        title: "Who we are",
        paragraphs: [
            "DXL Solutions is part of DXL and is based in Karachi, Pakistan. This notice explains how we handle the personal data that reaches us through this website."
        ]
    },
    {
        id: 'what-we-collect',
        title: "What we collect",
        paragraphs: [
            "When you send a project brief through the form on our contact page, we receive the details you enter: your name and email address and, if you choose to share them, your company, your phone or WhatsApp number, the services you are interested in, your timeline and your description of the project.",
            "When you contact us by email or WhatsApp, we receive whatever you include in your message, such as your name, your contact details and details of your project."
        ]
    },
    {
        id: 'how-we-use-it',
        title: "How we use it",
        paragraphs: [
            "We use your details to reply to your enquiry, to prepare a proposal and to keep a record of our conversation. We do not sell your data, and we will not add you to a marketing list unless you agree to it first."
        ]
    },
    {
        id: 'where-it-is-stored',
        title: "Where it is stored",
        paragraphs: [
            "Briefs sent through the form are saved to a private Google Sheet that only our team can open, and sent to our team by email through our Google account. Messages sent by email or WhatsApp stay in those accounts and may also be recorded in our internal customer records.",
            "Our website hosting provider and Google process this data on our behalf and keep short technical logs so they can run their services securely."
        ]
    },
    {
        id: 'cookies-and-analytics',
        title: "Cookies and analytics",
        paragraphs: [
            "We do not use advertising or analytics cookies. We count visits to this website with privacy friendly, cookieless statistics that do not identify you.",
            "Your browser keeps one small setting for the length of your visit so the opening animation does not replay on every page. It contains no personal data and disappears when you close the tab."
        ]
    },
     {
        id: 'how-long-we-keep-it',
        title: "How long we keep it",
        paragraphs: [
            "We keep enquiry records only for as long as we need them to respond. If we go on to work together, we keep them for the length of the engagement and any further period the law requires. You can ask us to delete your data at any time."
        ]
    },
    {
        id: 'your-rights',
        title: "Your rights",
        paragraphs: [
            `You can ask to see, correct or delete the personal data we hold about you, or object to how we use it. Email ${siteConfig.email} and we will respond within 30 days.`
        ]
    }
]

const Privacy: FC = (): ReactNode => {
    return (
        <Layout>
            <Seo
                title="Privacy"
                description="How DXL Solutions handles the personal data that reaches us through this website, by email and on WhatsApp."
            />

            <PageHero
                label="Privacy"
                title="Privacy notice."
                intro="Plain language, no surprises. Last updated 21 October 2026."
            />
            <section id='policy' className='relative py-20 md:py-28'>
                <div className='shell grid gap-14 lg:grid-cols-12'>
                    <nav aria-label="Privacy notice sections" className='lg:col-span-4'>
                        <div className='lg:sticky lg:top-28'>
                            <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                On this page
                            </p>
                            <ol className='mt-5 grid gap-1 border-l border-border'>
                                {SECTIONS.map((section, index) => (
                                    <li key={section.id}>
                                        <TransitionLink
                                            href={`#${section.id}`}
                                            className='group -ml-px flex items-baseline gap-3 border-l border-transparent py-2 pl-5 text-bone/70 transition-colors duration-300 hover:border-ignition hover:text-bone'
                                        >
                                            <span className='font-mono text-[11px] text-ignition'>
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            {section.title}
                                        </TransitionLink>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </nav>

                    <div className='grid gap-14 lg:col-span-8'>
                        {SECTIONS.map((section, index) => (
                            <Reveal key={section.id} as='article' className='scroll-mt-28 border-t border-border pt-8'>
                                <h2 id={section.id} className='scroll-mt-28 flex items-baseline gap-4 text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-tight tracking-[-0.035em]'>
                                    <span className='font-mono text-sm text-ignition'>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    {section.title}
                                </h2>
                                <div className='mt-6 grid max-w-2xl gap-4'>
                                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                                        <p key={paragraphIndex} className='text-lg leading-relaxed text-bone/75'>
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </Reveal>
                        ))}
 <Reveal as='article' className='border-t border-border pt-8'>
                            <h2 className='text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-tight tracking-[-0.035em]'>
                                Contact
                            </h2>
                            <ul className='mt-6 grid gap-2 text-lg text-bone/75'>
                                <li>
                                    Email:
                                    {' '}
                                    <a href={emailLink} className='text-bone underline underline-offset-4 hover:text-ignition'>
                                        {siteConfig.email}
                                    </a>
                                </li>
                                <li>
                                    WhatsApp:
                                    {' '}
                                    <a href={whatsappLink} target='_blank' rel='noopener noreferrer' className='text-bone underline underline-offset-4 hover:text-ignition'>
                                        {siteConfig.whatsappDisplay}
                                    </a>
                                </li>
                                <li>
                                    {siteConfig.location}
                                </li>
                            </ul>
                        </Reveal>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default Privacy