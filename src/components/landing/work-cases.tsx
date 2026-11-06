import type { FC, ReactNode } from 'react'
import type { CaseStudy, Discipline } from '@/types'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/generals/section-heading'
import { caseStudies, disciplineLabel } from '@/constants/portfolio'

/* The groups the cards sit in, by each project's first discipline. */
const GROUPS: { key: Discipline, title: string, intro: string }[] = [
    { key: 'brand', title: "Brand identity", intro: "Names, marks, type, packaging and the places a brand has to show up: shopfronts, boxes, tags and billboards." },
    { key: 'social', title: "Social media and campaigns", intro: "Launch campaigns and event branding, from the first teaser post to the ticket in your hand." }
]

interface CardProps {
    study: CaseStudy
    onOpen: (slug: string) => void
}

/* A cover that turns to the second image on hover, with what the project was underneath. */
const CaseCard: FC<CardProps> = ({ study, onOpen }): ReactNode => {
    const second = study.images.find(image => image.src !== study.cover.src)
    /* A panorama (a carousel strip) is shown whole rather than cropped to the card. */
    const wide = study.cover.width > study.cover.height * 2

    return (
        <button
            id={`case-${study.slug}`}
            type='button'
            onClick={() => onOpen(study.slug)}
            className='group block w-full scroll-mt-28 text-left'
            aria-label={`${study.name}, ${study.type}. Open the case study`}
        >
            <span className='chamfer relative block aspect-[4/5] overflow-hidden bg-graphite [--chamfer:16px]'>
                <Image
                    src={study.cover.src}
                    alt={study.cover.alt}
                    fill
                    sizes='(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw'
                    className={cn(
                        'transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105',
                        wide ? 'object-contain px-3' : 'object-cover',
                        second && 'group-hover:opacity-0'
                    )}
                />
                {second && (
                    <Image
                        src={second.src}
                        alt=''
                        fill
                        sizes='(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw'
                        className='scale-110 object-cover opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100'
                    />
                )}
                <span className='absolute left-3 top-3 bg-void/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone backdrop-blur-sm'>
                    {study.images.length}
                    {study.images.length === 1 ? ' image' : ' images'}
                </span>
                <span className='absolute bottom-3 right-3 flex size-10 items-center justify-center bg-ignition text-void opacity-0 transition-all duration-500 group-hover:opacity-100'>
                    <ArrowUpRight aria-hidden className='size-5' />
                </span>
            </span>

            <span className='mt-4 flex items-baseline justify-between gap-3'>
                <span className='text-xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-ignition md:text-2xl'>
                    {study.name}
                </span>
                <span className='font-mono text-[11px] text-ash'>
                    {study.year}
                </span>
            </span>
            <span className='mt-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-ash'>
                {study.type}
            </span>
            <span className='mt-2 block text-[15px] leading-snug text-bone/70'>
                {study.context}
            </span>
        </button>
    )
}

interface DialogProps {
    study: CaseStudy | null
    onClose: () => void
}

/* The case study itself: what it was and what we made, beside every image from the project. */
const CaseDialog: FC<DialogProps> = ({ study, onClose }): ReactNode => {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (study && !dialog.open) dialog.showModal()
        if (!study && dialog.open) dialog.close()
    }, [study])

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={event => { if (event.target === ref.current) onClose() }}
            aria-labelledby='case-title'
            className='m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-bone backdrop:bg-void/85 backdrop:backdrop-blur-sm'
        >
            {study && (
                <div className='ml-auto flex h-full w-full max-w-[1180px] flex-col overflow-y-auto bg-void lg:flex-row lg:overflow-hidden'>
                    <div className='flex flex-col gap-6 border-border p-6 md:p-10 lg:w-[38%] lg:shrink-0 lg:overflow-y-auto lg:border-r'>
                        <div className='flex items-start justify-between gap-4'>
                            <span className='font-mono text-[11px] uppercase tracking-[0.18em] text-ignition'>
                                Case study
                            </span>
                            <button
                                type='button'
                                onClick={onClose}
                                className='flex size-11 items-center justify-center border border-border text-bone transition-colors hover:border-ignition hover:text-ignition'
                                aria-label="Close the case study"
                            >
                                <X aria-hidden className='size-5' />
                            </button>
                        </div>

                        <div>
                            <h3 id='case-title' className='text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]'>
                                {study.name}
                            </h3>
                            <p className='mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ash'>
                                {study.type}
                                {' / '}
                                {study.year}
                            </p>
                        </div>

                        <div className='flex flex-wrap gap-1.5'>
                            {study.disciplines.map(key => (
                                <span key={key} className='border border-bone/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/80'>
                                    {disciplineLabel(key)}
                                </span>
                            ))}
                        </div>

                        <p className='text-base leading-relaxed text-bone/80 md:text-lg'>
                            {study.brief}
                        </p>

                        <div>
                            <p className='font-mono text-[11px] uppercase tracking-[0.18em] text-ash'>
                                What we made
                            </p>
                            <ul className='mt-3 border-t border-border'>
                                {study.made.map(item => (
                                    <li key={item} className='flex items-center gap-3 border-b border-border py-2.5 text-[15px]'>
                                        <span aria-hidden className='size-1.5 bg-ignition' />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className='grid content-start gap-3 p-3 sm:grid-cols-2 md:p-4 lg:flex-1 lg:overflow-y-auto'>
                        {study.images.map(image => (
                            <Image
                                key={image.src}
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                sizes='(min-width: 1180px) 720px, (min-width: 1024px) 60vw, 100vw'
                                className={cn('h-auto w-full bg-graphite', image.width > image.height * 1.15 && 'sm:col-span-2')}
                            />
                        ))}
                    </div>
                </div>
            )}
        </dialog>
    )
}

/*
 * More work, grouped by discipline. Each card opens its case study; a link to #case-<slug>
 * (the index at the top of the page uses these) scrolls to the card and opens it.
 */
export const WorkCases: FC = (): ReactNode => {
    const [open, setOpen] = useState<string | null>(null)
    const study = caseStudies.find(item => item.slug === open) ?? null

    const fromHash = useCallback(() => {
        const match = window.location.hash.match(/^#case-(.+)$/)
        if (match && caseStudies.some(item => item.slug === match[1])) setOpen(match[1])
    }, [])

    useEffect(() => {
        fromHash()
        window.addEventListener('hashchange', fromHash)

        return () => window.removeEventListener('hashchange', fromHash)
    }, [fromHash])

    const close = () => {
        setOpen(null)
        if (window.location.hash.startsWith('#case-')) history.replaceState(null, '', window.location.pathname)
    }

    return (
        <section id='more-work' className='relative py-24 md:py-36'>
            <div className='shell'>
                <SectionHeading
                    scramble
                    label="More work"
                    title="Identities and campaigns."
                    intro="Brands we drew and launches we ran, for restaurants, labels, markets and live events across Pakistan."
                />

                {GROUPS.map(group => {
                    const items = caseStudies.filter(item => item.disciplines[0] === group.key)

                    return (
                        <div key={group.key} className='mt-20 md:mt-28'>
                            <Reveal className='flex flex-col gap-3 border-t border-border pt-6 md:flex-row md:items-end md:justify-between md:gap-12'>
                                <h3 className='text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.04em]'>
                                    {group.title}
                                    <span className='ml-3 align-top font-mono text-sm text-ignition'>
                                        {String(items.length).padStart(2, '0')}
                                    </span>
                                </h3>
                                <p className='max-w-md text-[15px] leading-relaxed text-bone/70'>
                                    {group.intro}
                                </p>
                            </Reveal>

                            <ul className={cn('mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3')}>
                                {items.map((item, index) => (
                                    <Reveal key={item.slug} as='li' delay={(index % 3) * 0.08}>
                                        <CaseCard study={item} onOpen={setOpen} />
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                    )
                })}
            </div>

            <CaseDialog study={study} onClose={close} />
        </section>
    )
}
