import type { FC, ReactNode } from 'react'

import { TransitionLink } from '@/components/motion/page-transition'

import {
    emailLink,
    siteConfig,
    whatsappLink
} from '@/constants/site'

const linkClass = 'transition-colors duration-300 hover:text-bone'

/* One quiet line: who we are, where, and how to reach us. */
export const Footer: FC = (): ReactNode => {
    return (
        <footer className='shell'>
            <div className='flex flex-col gap-6 border-t border-border py-10 text-[14px] text-ash md:flex-row md:items-center md:justify-between'>
                <p suppressHydrationWarning>
                    © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.location}.
                </p>

                <ul className='flex flex-wrap gap-x-8 gap-y-2'>
                    <li>
                        <a href={emailLink} className={linkClass}>
                            {siteConfig.email}
                        </a>
                    </li>
                    <li>
                        <a href={whatsappLink} target='_blank' rel='noopener noreferrer' className={linkClass}>
                            WhatsApp
                        </a>
                    </li>
                    <li>
                        <TransitionLink href='/privacy' className={linkClass}>
                            Privacy
                        </TransitionLink>
                    </li>
                </ul>
            </div>
        </footer>
    )
}
