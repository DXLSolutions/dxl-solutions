import type { AnchorHTMLAttributes, FC, ReactNode } from 'react'

import Link from 'next/link'
import { useIntro } from '@/components/motion/intro'

interface TransitionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
    href: string
    children: ReactNode
}

/* True once the intro has lifted, so a page can play its opening animation. */
export const usePageReady = (): boolean => {
    return useIntro().introDone
}

/*
 * The site's internal link. It opens the page the moment it is clicked: nothing covers the screen or
 * waits for an animation first. Next.js handles prefetching, modifier keys, #hash links (their targets
 * set scroll-mt to clear the header) and the scroll position on back and forward.
 */
export const TransitionLink: FC<TransitionLinkProps> = ({ href, children, ...props }): ReactNode => {
    return (
        <Link href={href} {...props}>
            {children}
        </Link>
    )
}
