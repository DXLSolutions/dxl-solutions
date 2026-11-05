import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { Magnetic } from '@/components/motion/magnetic'
import { RollText } from '@/components/motion/roll-text'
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

const baseLayer: Record<ButtonVariant, string> = {
    'primary': 'chamfer bg-ignition',
    'light': 'chamfer bg-bone',
    'dark': 'chamfer bg-void',
    'outline': 'border border-bone/30',
    'outline-dark': 'border border-void/35'
}

const fillLayer: Record<ButtonVariant, string> = {
    'primary': 'chamfer bg-bone',
    'light': 'chamfer bg-ignition',
    'dark': 'chamfer bg-bone',
    'outline': 'bg-bone',
    'outline-dark': 'bg-void'
}

const textColor: Record<ButtonVariant, string> = {
    'primary': 'text-void',
    'light': 'text-void',
    'dark': 'text-bone group-hover:text-void',
    'outline': 'text-bone group-hover:text-void',
    'outline-dark': 'text-void group-hover:text-bone'
}
const sizes: Record<ButtonSize, string> = {
    sm: 'h-10 gap-2.5 px-4 text-[length:11px]',
    md: 'h-12 gap-3 px-5 text-[length:12px]',
    lg: 'h-14 gap-4 px-6 text-[length:12px] md:h-16 md:px-7 md:text-[length:13px]'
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
        'group relative inline-flex shrink-0 items-center justify-center whitespace-nowrap font-mono font-semibold uppercase tracking-[0.12em] transition-colors duration-500 [--chamfer:10px] max-lg:transition-[color,scale] max-lg:active:scale-[0.96]',
        textColor[variant],
        sizes[size],
        className
    )

    const content = (
        <>
            <span aria-hidden className={cn('absolute inset-0', baseLayer[variant])} />
            <span
                aria-hidden
                className={cn(
                    'absolute inset-0 z-0 origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 max-lg:duration-300 max-lg:group-active:origin-left max-lg:group-active:scale-x-100',
                    fillLayer[variant]
                )}
            />
            <span data-btn-label={variant} className={cn('relative z-10 transition-colors duration-500', textColor[variant])}>{children}</span>
            {Icon && (
                <Icon
                    aria-hidden
                    className={cn(textColor[variant], 'relative z-10 size-4 transition-all duration-500', icon === 'arrow' && 'group-hover:rotate-45')}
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

    if (!magnetic) return link

    return (
        <Magnetic strength={0.22}>
            {link}
        </Magnetic>
    )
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
        <> <span className='relative pb-1'>
                <RollText text={children} />
                <span aria-hidden className='absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:origin-left group-hover:scale-x-100' />
            </span>
            <span aria-hidden className='flex size-8 items-center justify-center border border-current/25 transition-colors duration-500 group-hover:border-ignition group-hover:bg-ignition group-hover:text-void'>
                <ArrowUpRight className='size-3.5 transition-transform duration-500 group-hover:rotate-45' />
            </span>
        </>
    )

    const classes = cn('group inline-flex items-center gap-3 font-mono text-[12px] font-semibold uppercase tracking-[0.14em]', className)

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