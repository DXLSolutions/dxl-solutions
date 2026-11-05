import type { FC, ReactNode } from 'react'
import type { ProcessStep } from '@/types'

import { cn } from '@/lib/utils'
import { DrawLine, Reveal } from '@/components/motion/reveal'

interface StepsGridProps {
    steps: ProcessStep[]
    className?: string
    columns?: 3 | 4
}

/* Numbered stages joined by a line that draws across as the row comes into view. */
export const StepsGrid: FC<StepsGridProps> = ({ steps, className, columns = 4 }): ReactNode => {
    return (
        <div className={cn('relative', className)}>
            <div aria-hidden className='absolute inset-x-0 top-[22px] hidden md:block'>
                <DrawLine className='bg-ignition/50' />
            </div>

            <ol className={cn('grid gap-12 md:gap-8', columns === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3')}>
                {steps.map((step, index) => (
                    <Reveal key={step.title} as='li' delay={0.15 + index * 0.12} className='relative'>
                        <span className='relative z-10 flex size-11 items-center justify-center border border-ignition bg-void font-mono text-sm font-semibold text-ignition'>
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className='mt-7 text-2xl font-semibold tracking-[-0.03em] md:text-[1.7rem]'>
                            {step.title}
                        </h3>
                        <p className='mt-3 leading-relaxed text-bone/65'>
                            {step.text}
                        </p>
                    </Reveal>
                ))}
            </ol>
        </div>
    )
}
