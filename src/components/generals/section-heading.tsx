import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion/reveal'
import { SplitReveal } from '@/components/motion/split-reveal'
import { ScrambleText } from '@/components/motion/scramble-text'

type Tone = 'dark' | 'light' | 'ignition'

interface SectionLabelProps {
    label: string
    index?: string
    tone?: Tone
    className?: string
    scramble?: boolean
}

/* Pass scramble to have the label decode itself from random glyphs as it scrolls into view. */
export const SectionLabel: FC<SectionLabelProps> = ({ label, index, tone = 'dark', className, scramble = false }): ReactNode => {
    return (
        <div
            className={cn(
                'flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em]',
                tone === 'dark' && 'text-ash',
                tone === 'light' && 'text-void/65',
                tone === 'ignition' && 'text-void/75',
                className
            )}
        >
            {index && (
                <span className={cn('chamfer-br px-1.5 py-0.5 font-semibold [--chamfer:5px]', tone === 'ignition' ? 'bg-void text-bone' : 'bg-ignition text-void')}>
                    {index}
                </span>
            )}
            <span aria-hidden className='h-px w-8 bg-current opacity-60' />
            {scramble ? (
                <ScrambleText text={label} />
            ) : (
                <span>
                    {label}
                </span>
            )}
        </div>
    )
}

interface SectionHeadingProps {
    label: string
    index?: string
    title: string
    intro?: string
    tone?: Tone
    accents?: Record<string, string>
    className?: string
    titleClassName?: string
    scramble?: boolean
}

export const SectionHeading: FC<SectionHeadingProps> = ({
    label,
    index,
    title,
    intro,
    tone = 'dark',
    accents,
    className,
    titleClassName,
    scramble = false
}): ReactNode => {
    return (
        <div className={cn('grid gap-10 lg:grid-cols-12 lg:items-end', className)}>
            <div className='lg:col-span-8'>
                <Reveal y={16}>
                    <SectionLabel label={label} index={index} tone={tone} scramble={scramble} />
                </Reveal>

                <SplitReveal
                    as='h2'
                    text={title}
                    accents={accents}
                    className={cn('mt-7 text-[clamp(2.4rem,5.4vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]', titleClassName)}
                />
            </div>

            {intro && (
                <Reveal delay={0.2} className='lg:col-span-4 lg:pb-2'>
                    <p className={cn('text-lg leading-relaxed', tone === 'dark' ? 'text-bone/65' : 'text-void/70')}>
                        {intro}
                    </p>
                </Reveal>
            )}
        </div>
    )
}
