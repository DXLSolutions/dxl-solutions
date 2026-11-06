import type { FC, ReactNode } from 'react'
import type { Discipline } from '@/types'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { directory, disciplines, disciplineLabel } from '@/constants/portfolio'

type Filter = Discipline | 'all'

/*
 * The index under the work page hero: every project as a large row with a thumbnail, what it was,
 * and the disciplines it covers. The tabs filter by discipline; rows jump to the study further down.
 */
export const WorkDirectory: FC = (): ReactNode => {
    const [filter, setFilter] = useState<Filter>('all')
    const rows = filter === 'all' ? directory : directory.filter(entry => entry.disciplines.includes(filter))
    const count = (key: Filter) => key === 'all' ? directory.length : directory.filter(entry => entry.disciplines.includes(key)).length
    const tabs: { key: Filter, label: string }[] = [{ key: 'all', label: "All work" }, ...disciplines]

    return (
        <div>
            <div role='group' aria-label="Filter the work by discipline" className='flex flex-wrap gap-2'>
                {tabs.map(tab => {
                    const on = tab.key === filter

                    return (
                        <button
                            key={tab.key}
                            type='button'
                            aria-pressed={on}
                            onClick={() => setFilter(tab.key)}
                            className={cn(
                                'group flex items-center gap-2.5 border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300',
                                on ? 'border-ignition bg-ignition text-void' : 'border-border text-bone/75 hover:border-bone/40 hover:text-bone'
                            )}
                        >
                            {tab.label}
                            <span className={cn('tabular-nums', on ? 'text-void/70' : 'text-ash')}>
                                {String(count(tab.key)).padStart(2, '0')}
                            </span>
                        </button>
                    )
                })}
            </div>

            <ul className='mt-8 border-t border-border'>
                <AnimatePresence initial={false} mode='popLayout'>
                    {rows.map((entry, index) => (
                        <motion.li
                            key={entry.slug}
                            layout
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, transition: { duration: 0.15 } }}
                            transition={{ duration: 0.5, ease: EASE_OUT, delay: Math.min(index, 8) * 0.03 }}
                            className='border-b border-border'
                        >
                            <a
                                href={entry.href}
                                className='group relative grid grid-cols-[72px_1fr_auto] items-center gap-4 overflow-hidden py-4 sm:grid-cols-[112px_1fr_auto] sm:gap-6 md:py-5 lg:grid-cols-[136px_minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:gap-8'
                            >
                                <span aria-hidden className='absolute inset-0 origin-left scale-x-0 bg-ignition/[0.07] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100' />

                                <span className='relative aspect-[4/3] overflow-hidden bg-graphite'>
                                    <Image
                                        src={entry.thumb}
                                        alt=''
                                        fill
                                        sizes='(min-width: 1024px) 136px, (min-width: 640px) 112px, 72px'
                                        className='object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110'
                                    />
                                </span>

                                <span className='relative min-w-0'>
                                    <span className='flex items-baseline gap-3'>
                                        <span className='hidden font-mono text-[11px] text-ash sm:inline'>
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <span className='truncate text-[clamp(1.35rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.035em] transition-colors duration-300 group-hover:text-ignition'>
                                            {entry.name}
                                        </span>
                                    </span>
                                    <span className='mt-2 block truncate font-mono text-[10px] uppercase tracking-[0.16em] text-ash sm:pl-8'>
                                        {entry.type}
                                        {' / '}
                                        {entry.year}
                                        {entry.featured && <span className='ml-2 hidden text-ignition sm:inline'>Full case study</span>}
                                    </span>
                                    <span className='mt-2 block text-sm leading-snug text-bone/70 sm:pl-8 lg:hidden'>
                                        {entry.context}
                                    </span>
                                </span>

                                <span className='relative hidden min-w-0 lg:block'>
                                    <span className='block text-[15px] leading-snug text-bone/75'>
                                        {entry.context}
                                    </span>
                                    <span className='mt-3 flex flex-wrap gap-1.5'>
                                        {entry.disciplines.map(key => (
                                            <span key={key} className='border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/70'>
                                                {disciplineLabel(key)}
                                            </span>
                                        ))}
                                    </span>
                                </span>

                                <ArrowDownRight aria-hidden className='relative size-5 text-ash transition-transform duration-500 group-hover:rotate-45 group-hover:text-ignition' />
                            </a>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ul>
        </div>
    )
}
