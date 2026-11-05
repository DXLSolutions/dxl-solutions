import type { FC, ReactNode } from 'react'
import type { WorkPhoto } from '@/types'

import Image from 'next/image'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { EASE_IN_OUT } from '@/lib/motion'

import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform
} from 'motion/react'

interface WorkPhotoFrameProps {
    photo: WorkPhoto
    sizes: string
    className?: string
    imageClassName?: string
    priority?: boolean
    zoom?: number
    delay?: number
}

/*
 * A project photo that wipes open from the bottom when it enters view, then eases out of a
 * slow scroll linked zoom and drift. The wipe runs on this element's own clip-path, so put any
 * chamfer on a parent wrapper, never on this frame.
 */
export const WorkPhotoFrame: FC<WorkPhotoFrameProps> = ({
    photo,
    sizes,
    className,
    imageClassName,
    priority = false,
    zoom = 0.22,
    delay = 0
}): ReactNode => {
    const ref = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
    const scale = useTransform(scrollYProgress, [0, 0.6], [1 + zoom, 1])
    const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

    return (
        <motion.div
            ref={ref}
            className={cn('relative overflow-hidden', className)}
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : delay, ease: EASE_IN_OUT }}
        >
            <motion.div className='absolute inset-x-0 inset-y-[-8%] will-change-transform' style={{ scale, y }}>
                <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className={cn('object-cover', imageClassName)}
                    style={{ objectPosition: photo.position ?? '50% 50%' }}
                />
            </motion.div>
        </motion.div>
    )
}
