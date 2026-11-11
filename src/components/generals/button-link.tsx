import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { TransitionLink } from '@/components/motion/page-transition'

import {
    ArrowUpRight,
    Mail,
    MessageCircle
} from 'lucide-react'

type ButtonVariant = 'primary' | 'light' | 'dark' | 'outline' | 'outline-dark'
type ButtonSize = 'sm' | 'md' | 'lg'
type ButtonIcon = 'arrow' | 'whatsapp' | 'mail' | 'none'

interface ButtonLinkProps {
    href: string
    children: string
    variant?: ButtonVariant
    size?: ButtonSize
    icon?: ButtonIcon
    magnetic?: boolean
    cursor?: string
    className?: string
}

const isExternal = (href: string): boolean => /^(https?:|mailto:|tel:)/.test(href)

/*
 * Plain, quiet buttons. Bone and Void swap between night and day, so 'primary' is always the strongest
 * button on the page; Ignition only shows up on hover.
 */
const variants: Record<ButtonVariant, string> = {
    'primary': 'bg-bone text-void hover:bg-ignition hover:text-ink focus-visible:bg-ignition focus-visible:text-ink',
    'light': 'border border-bone/25 text-bone hover:border-bone',
    'dark': 'bg-void text-bone hover:bg-ignition hover:text-ink',
    'outline': 'border border-bone/25 text-bone hover:border-bone',
    'outline-dark': 'border border-void/30 text-void hover:border-void'
}

const sizes: Record<ButtonSize, string> = {
    sm: 'h-10 gap-2 px-4 text-[length:14px]',
    md: 'h-12 gap-2.5 px-5 text-[length:15px]',
    lg: 'h-14 gap-3 px-7 text-[length:15px]'
}

const icons: Record<Exclude<ButtonIcon, 'none'>, typeof ArrowUpRight> = {
    arrow: ArrowUpRight,
    whatsapp: MessageCircle,
    mail: Mail
}

export const ButtonLink: FC<ButtonLinkProps> = ({
    href,
    children,
    variant = 'primary',
    size = 'md',
    icon = 'arrow',
    magnetic = false,
    cursor,
    className
}): ReactNode => {
    const Icon = icon === 'none' ? null : icons[icon]
    const external = isExternal(href)
    const opensTab = /^https?:/.test(href)

    const classes = cn(
        'group relative inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors duration-300',
        variants[variant],
        sizes[size],
        className
    )

    const content = (
        <>
            <span>{children}</span>
            {Icon && (
                <Icon
                    aria-hidden
                    className={cn('size-4 transition-transform duration-300', icon === 'arrow' && 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5')}
                />
            )}
        </>
    )
     const link = external
        ? (
            <a
                href={href}
                target={opensTab ? '_blank' : undefined}
                rel={opensTab ? 'noopener noreferrer' : undefined}
                data-cursor={cursor}
                className={classes}
            >
                {content}
                {opensTab && (
                    <span className='sr-only'>
                        (opens in a new tab)
                    </span>
                )}
            </a>
        )
        : (
            <TransitionLink href={href} data-cursor={cursor} className={classes}>
                {content}
            </TransitionLink>
        )

    return link
}

interface ArrowLinkProps {
    href: string
    children: string
    className?: string
    cursor?: string
}

export const ArrowLink: FC<ArrowLinkProps> = ({ href, children, className, cursor }): ReactNode => {
    const external = isExternal(href)

    const content = (
        <>
            <span className='relative pb-0.5'>
                {children}
                <span aria-hidden className='absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-current opacity-30 transition-opacity duration-300 group-hover:opacity-100' />
            </span>
            <ArrowUpRight aria-hidden className='size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
        </>
    )

    const classes = cn('group inline-flex items-center gap-2 text-[15px] font-medium', className)

    if (external) {
        const opensTab = /^https?:/.test(href)

        return (
            <a
                href={href}
                target={opensTab ? '_blank' : undefined}
                rel={opensTab ? 'noopener noreferrer' : undefined}
                data-cursor={cursor}
                className={classes}
            >
                {content}
                {opensTab && (
                    <span className='sr-only'>
                        (opens in a new tab)
                    </span>
                )}
            </a>
        )
    }

    return (
        <TransitionLink href={href} data-cursor={cursor} className={classes}>
            {content}
        </TransitionLink>
    )
}