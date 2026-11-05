import type { FC, ReactNode } from 'react'

import Image from 'next/image'
import { Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BrowserFrameProps {
    src: string
    alt: string
    domain: string
    sizes: string
    className?: string
    imageClassName?: string
    priority?: boolean
}

/*
 * A real looking browser window around a site capture (1440 by 900). Everything inside is sized in
 * container units, so the chrome stays in proportion from a small card up to a full width stage.
 */
export const BrowserFrame: FC<BrowserFrameProps> = ({ src, alt, domain, sizes, className, imageClassName, priority = false }): ReactNode => {
    return (
        <div className={cn('@container', className)}>
            <div className='overflow-hidden rounded-[1.4cqw] bg-[#0b0d14] shadow-[0_4cqw_8cqw_-2cqw_rgb(0_0_0/0.75),0_0_0_1px_rgb(255_255_255/0.09)]'>
                <div className='flex items-center gap-[1.2cqw] border-b border-white/[0.07] bg-[#12151f] px-[1.6cqw] py-[1cqw]'>
                    <span aria-hidden className='flex gap-[0.7cqw]'>
                        <span className='size-[0.9cqw] rounded-full bg-white/25' />
                        <span className='size-[0.9cqw] rounded-full bg-white/15' />
                        <span className='size-[0.9cqw] rounded-full bg-white/15' />
                    </span>
                    <span className='mx-auto flex w-[42%] items-center justify-center gap-[0.6cqw] rounded-full bg-white/[0.06] py-[0.45cqw] text-[1.1cqw] leading-none text-white/55'>
                        <Lock aria-hidden className='size-[1cqw]' />
                        {domain}
                    </span>
                    <span aria-hidden className='w-[3.7cqw]' />
                </div>

                <div className='relative aspect-[1440/900]'>
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        sizes={sizes}
                        priority={priority}
                        className={cn('object-cover object-top', imageClassName)}
                    />
                </div>
            </div>
        </div>
    )
}
interface PhoneFrameProps {
    src: string
    alt: string
    sizes: string
    className?: string
    priority?: boolean
}

/* A modern phone with a slim bezel, side keys, a status bar and an island over a mobile capture (375 by 812). */
export const PhoneFrame: FC<PhoneFrameProps> = ({ src, alt, sizes, className, priority = false }): ReactNode => {
    return (
        <div className={cn('@container', className)}>
            <div className='relative aspect-[375/812] rounded-[15cqw] bg-[#0a0a0d] p-[3.4cqw] shadow-[0_10cqw_18cqw_-6cqw_rgb(0_0_0/0.85),0_0_0_1px_rgb(255_255_255/0.14),inset_0_0_0_1px_rgb(255_255_255/0.06)]'>
                <span aria-hidden className='absolute -left-[1.2cqw] top-[22%] h-[7%] w-[1.2cqw] rounded-l-full bg-[#1b1c22]' />
                <span aria-hidden className='absolute -left-[1.2cqw] top-[31%] h-[11%] w-[1.2cqw] rounded-l-full bg-[#1b1c22]' />
                <span aria-hidden className='absolute -right-[1.2cqw] top-[27%] h-[14%] w-[1.2cqw] rounded-r-full bg-[#1b1c22]' />

                <div className='relative flex size-full flex-col overflow-hidden rounded-[11.6cqw] bg-[#070910]'>
                    <div className='relative flex h-[12cqw] shrink-0 items-center justify-between px-[8cqw] text-[3.6cqw] font-semibold text-white'>
                        <span>
                            9:41
                        </span>
                        <span aria-hidden className='absolute left-1/2 top-[2.6cqw] h-[8cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black' />
                        <span aria-hidden className='flex items-end gap-[0.8cqw]'>
                            <span className='h-[1.6cqw] w-[0.9cqw] rounded-[0.3cqw] bg-white' />
                            <span className='h-[2.2cqw] w-[0.9cqw] rounded-[0.3cqw] bg-white' />
                            <span className='h-[2.8cqw] w-[0.9cqw] rounded-[0.3cqw] bg-white' />
                            <span className='ml-[1cqw] h-[2.8cqw] w-[5.6cqw] rounded-[0.8cqw] border-[0.4cqw] border-white/80 p-[0.3cqw]'>
                                <span className='block size-full rounded-[0.3cqw] bg-white' />
                            </span>
                        </span>
                    </div>

                    <div className='relative min-h-0 flex-1'>
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            sizes={sizes}
                            priority={priority}
                            className='object-cover object-top'
                        />
                    </div>

                    <span aria-hidden className='absolute bottom-[1.8cqw] left-1/2 h-[1.2cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-white/70' />
                </div>
            </div>
        </div>
    )
}