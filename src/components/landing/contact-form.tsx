import type {
    ChangeEvent,
    FC,
    FormEvent,
    ReactNode
} from 'react'

import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/lib/motion'
import { RollText } from '@/components/motion/roll-text'
import { TransitionLink } from '@/components/motion/page-transition'
import { Asterisk } from '@/components/generals/logo'
import { getService } from '@/constants/services'
import { emailLink, siteConfig } from '@/constants/site'
import { serviceOptions, timelineOptions } from '@/constants/company'

type FieldName = 'name' | 'email' | 'company' | 'phone' | 'message'
type Status = 'idle' | 'submitting' | 'success' | 'error'

interface FormValues {
    name: string
    email: string
    company: string
    phone: string
    services: string[]
    timeline: string
    message: string
    website: string
}

const INITIAL_VALUES: FormValues = {
    name: '',
    email: '',
    company: '',
    phone: '',
    services: [],
    timeline: '',
    message: '',
    website: ''
}

const EMAIL_PATTERN = /^[^\s@<>()[\],;:"']+@[^\s@<>()[\],;:"']+\.[a-z]{2,}$/i
const FIELD_ORDER: FieldName[] = ['name', 'email', 'message']

const validate = (values: FormValues): Partial<Record<FieldName, string>> => {
    const errors: Partial<Record<FieldName, string>> = {}

    if (values.name.trim().length < 2) errors.name = "Please tell us your name."
    if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address."
    if (values.message.trim().length < 20) errors.message = "Please tell us a little more about the project, at least 20 characters."

    return errors
}

interface FieldShellProps {
    id: string
    index: string
    label: string
    optional?: boolean
    error?: string
    children: ReactNode
}

const FieldShell: FC<FieldShellProps> = ({ id, index, label, optional = false, error, children }): ReactNode => {
    return (
        <div>
            <label htmlFor={id} className='flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                <span>
                    <span className='text-ignition'>
                        {index}
                    </span>
                    {' / '}
                    {label}
                </span>
                {optional && (
                    <span className='text-ash/70'>
                        Optional
                    </span>
                )}
            </label>

            <div className='group relative mt-3'>
                {children}
                <span aria-hidden className={cn('absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]', error ? 'scale-x-100 bg-destructive' : 'scale-x-0 bg-ignition group-focus-within:scale-x-100')} />
            </div>

            {error && (
                <p id={`${id}-error`} className='mt-2 text-sm text-destructive'>
                    {error}
                </p>
            )}
        </div>
    )
}

const inputClasses = 'w-full border-b border-border bg-transparent pb-3 text-xl text-bone placeholder:text-bone/25 focus-visible:outline-none md:text-2xl'

export const ContactForm: FC = (): ReactNode => {
    const router = useRouter()
    const formRef = useRef<HTMLFormElement>(null)
    const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
    const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
    const [status, setStatus] = useState<Status>('idle')
    const [serverMessage, setServerMessage] = useState('')
    const [sentName, setSentName] = useState('')

    useEffect(() => {
        if (!router.isReady) return

        const slug = typeof router.query.service === 'string' ? router.query.service : ''
        const service = getService(slug)

        if (!service) return

        setValues(current => current.services.includes(service.title) ? current : { ...current, services: [...current.services, service.title] })
    }, [router.isReady, router.query.service])

    const update = (field: keyof FormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { value } = event.target

        setValues(current => ({ ...current, [field]: value }))

        if (field in errors) setErrors(current => ({ ...current, [field]: undefined }))
    }

    const toggleService = (option: string) => {
        setValues(current => ({
            ...current,
            services: current.services.includes(option)
                ? current.services.filter(item => item !== option)
                : [...current.services, option]
        }))
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (status === 'submitting') return

        const nextErrors = validate(values)

        setErrors(nextErrors)
        setServerMessage('')

        const firstInvalid = FIELD_ORDER.find(field => nextErrors[field])

        if (firstInvalid) {
            formRef.current?.querySelector<HTMLElement>(`#brief-${firstInvalid}`)?.focus()
            return
        }

        setStatus('submitting')

        try {
            const controller = new AbortController()
            const timeout = window.setTimeout(() => controller.abort(), 45_000)
            const response = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...values, source: router.asPath }),
                signal: controller.signal
            })
            window.clearTimeout(timeout)

            const data = await response.json().catch(() => null) as { ok?: boolean, message?: string, fields?: Partial<Record<FieldName, string>> } | null

            if (!response.ok || !data?.ok) {
                if (data?.fields) setErrors(data.fields)
                setServerMessage(data?.message ?? `Something went wrong sending your brief. Please try again, or email us at ${siteConfig.email}.`)
                setStatus('error')
                return
            }

            setSentName(values.name.trim().split(' ')[0] ?? '')
            setValues(INITIAL_VALUES)
            setStatus('success')
        }
        catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') {
                setServerMessage(`This is taking longer than usual. Your brief may already have reached us, so please wait before sending it again. For help, email ${siteConfig.email}.`)
            }
            else {
                setServerMessage(`We could not reach the server. Please try again, or email us at ${siteConfig.email}.`)
            }
            setStatus('error')
        }
    }

    const reset = () => {
        setStatus('idle')
        setServerMessage('')
        setErrors({})
    }

    return (
        <div className='relative'>
            <AnimatePresence mode='wait' initial={false}>
                {status === 'success'
                    ? (
                        <motion.div
                            key='success'
                            role='status'
                            className='on-ignition chamfer relative overflow-hidden bg-ignition p-8 text-void [--chamfer:26px] md:p-12'
                            initial={{ opacity: 0, y: 30, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.7, ease: EASE_OUT }}
                        >
                            <div aria-hidden className='blueprint-grid-dark pointer-events-none absolute inset-0' />
                            <Asterisk aria-hidden className='absolute -right-10 -top-10 size-48 animate-spin-slow text-void/15' />

                            <div className='relative'>
                                <p className='font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-void/70'>
                                    Transmission received
                                </p>
                                <h2 className='mt-8 text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]'>
                                    {sentName ? `Thanks, ${sentName}. Your brief is with us.` : "Thanks. Your brief is with us."}
                                </h2>
                                <p className='mt-6 max-w-lg text-lg leading-relaxed text-void/80'>
                                    The team will read it and reply by email to set up a short call. If it is urgent, message us on WhatsApp at {siteConfig.whatsappDisplay}.
                                </p>

                                <button
                                    type='button'
                                    onClick={reset}
                                    className='group mt-10 inline-flex items-center gap-3 border border-void/35 px-5 py-3 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-void hover:text-bone'
                                >
                                    <RotateCcw className='size-4 transition-transform duration-500 group-hover:-rotate-180' />
                                    Send another brief
                                </button>
                            </div>
                        </motion.div>
                    )
                    : (
                        <motion.form
                            key='form'
                            ref={formRef}
                            noValidate
                            onSubmit={handleSubmit}
                            className='grid gap-12'
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.6, ease: EASE_OUT }}
                            aria-describedby={serverMessage ? 'brief-server-message' : undefined}
                        >
                            <div className='grid gap-12 md:grid-cols-2 md:gap-10'>
                                <FieldShell id='brief-name' index='01' label="Your name" error={errors.name}>
                                    <input
                                        id='brief-name'
                                        name='name'
                                        type='text'
                                        autoComplete='name'
                                        required
                                        maxLength={120}
                                        placeholder="Ada Khan"
                                        value={values.name}
                                        onChange={update('name')}
                                        aria-invalid={Boolean(errors.name)}
                                        aria-describedby={errors.name ? 'brief-name-error' : undefined}
                                        className={inputClasses}
                                    />
                                </FieldShell>

                                <FieldShell id='brief-email' index='02' label="Email" error={errors.email}>
                                    <input
                                        id='brief-email'
                                        name='email'
                                        type='email'
                                        autoComplete='email'
                                        inputMode='email'
                                        required
                                        maxLength={200}
                                        placeholder="you@company.com"
                                        value={values.email}
                                        onChange={update('email')}
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={errors.email ? 'brief-email-error' : undefined}
                                        className={inputClasses}
                                    />
                                </FieldShell>

                                <FieldShell id='brief-company' index='03' label="Company" optional>
                                    <input
                                        id='brief-company'
                                        name='company'
                                        type='text'
                                        autoComplete='organization'
                                        maxLength={120}
                                        placeholder="Company or project name"
                                        value={values.company}
                                        onChange={update('company')}
                                        className={inputClasses}
                                    />
                                </FieldShell>

                                <FieldShell id='brief-phone' index='04' label="Phone or WhatsApp" optional>
                                    <input
                                        id='brief-phone'
                                        name='phone'
                                        type='tel'
                                        autoComplete='tel'
                                        inputMode='tel'
                                        maxLength={40}
                                        placeholder="+92 300 000 0000"
                                        value={values.phone}
                                        onChange={update('phone')}
                                        className={inputClasses}
                                    />
                                </FieldShell>
                            </div>

                            <fieldset>
                                <legend className='flex w-full items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                    <span>
                                        <span className='text-ignition'>
                                            05
                                        </span>
                                        {' / What do you need?'}
                                    </span>
                                    <span className='text-ash/70'>
                                        Pick any
                                    </span>
                                </legend>

                                <div className='mt-5 flex flex-wrap gap-2.5'>
                                    {serviceOptions.map(option => {
                                        const checked = values.services.includes(option)

                                        return (
                                            <label key={option} className='cursor-pointer'>
                                                <input
                                                    type='checkbox'
                                                    name='services'
                                                    value={option}
                                                    checked={checked}
                                                    onChange={() => toggleService(option)}
                                                    className='peer sr-only'
                                                />
                                                <span
                                                    className={cn(
                                                        'flex items-center gap-2 border px-4 py-2.5 text-[15px] transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ignition',
                                                        checked ? 'border-ignition bg-ignition text-ink' : 'border-border text-bone/80 hover:border-bone/40 hover:text-bone'
                                                    )}
                                                >
                                                    <Asterisk aria-hidden className={cn('size-3 transition-transform duration-500', checked ? 'rotate-90' : 'text-ignition')} />
                                                    {option}
                                                </span>
                                            </label>
                                        )
                                    })}
                                </div>
                            </fieldset>

                            <fieldset>
                                <legend className='flex w-full items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ash'>
                                    <span>
                                        <span className='text-ignition'>
                                            06
                                        </span>
                                        {' / Timeline'}
                                    </span>
                                    <span className='text-ash/70'>
                                        Optional
                                    </span>
                                </legend>

                                <div className='mt-5 flex flex-wrap gap-2.5'>
                                    {timelineOptions.map(option => {
                                        const checked = values.timeline === option

                                        return (
                                            <label key={option} className='cursor-pointer'>
                                                <input
                                                    type='radio'
                                                    name='timeline'
                                                    value={option}
                                                    checked={checked}
                                                    onChange={() => setValues(current => ({ ...current, timeline: option }))}
                                                    className='peer sr-only'
                                                />
                                                <span
                                                    className={cn(
                                                        'block border px-4 py-2.5 text-[15px] transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ignition',
                                                        checked ? 'border-bone bg-bone text-void' : 'border-border text-bone/80 hover:border-bone/40 hover:text-bone'
                                                    )}
                                                >
                                                    {option}
                                                </span>
                                            </label>
                                        )
                                    })}
                                </div>
                            </fieldset>

                            <FieldShell id='brief-message' index='07' label="Tell us about the project" error={errors.message}>
                                <textarea
                                    id='brief-message'
                                    name='message'
                                    required
                                    rows={5}
                                    maxLength={5000}
                                    placeholder="What are you building, who is it for, and what does success look like?"
                                    value={values.message}
                                    onChange={update('message')}
                                    aria-invalid={Boolean(errors.message)}
                                    aria-describedby={errors.message ? 'brief-message-error' : undefined}
                                    className={cn(inputClasses, 'resize-none text-lg leading-relaxed md:text-xl')}
                                />
                            </FieldShell>

                            <div aria-hidden className='absolute -left-[9999px] top-auto size-px overflow-hidden'>
                                <label htmlFor='brief-website'>
                                    Website
                                </label>
                                <input
                                    id='brief-website'
                                    name='website'
                                    type='text'
                                    tabIndex={-1}
                                    autoComplete='off'
                                    value={values.website}
                                    onChange={update('website')}
                                />
                            </div>

                            <AnimatePresence>
                                {status === 'error' && serverMessage && (
                                    <motion.p
                                        id='brief-server-message'
                                        role='alert'
                                        className='border border-destructive/50 bg-destructive/10 px-5 py-4 text-bone'
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        {serverMessage}
                                        {' '}
                                        <a href={emailLink} className='underline underline-offset-4'>
                                            Email us
                                        </a>
                                    </motion.p>
                                )}
                            </AnimatePresence>

                            <div className='flex flex-col items-start gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between'>
                                <p className='max-w-sm text-sm leading-relaxed text-ash'>
                                    We only use your details to reply to this brief. Read our
                                    {' '}
                                    <TransitionLink href='/privacy' className='text-bone underline underline-offset-4 transition-colors hover:text-ignition'>
                                        privacy notice
                                    </TransitionLink>
                                    {' '}
                                    to see how we handle them.
                                </p>

                                <button
                                    type='submit'
                                    disabled={status === 'submitting'}
                                    data-cursor='Send'
                                    className='group relative inline-flex h-16 shrink-0 items-center gap-4 px-7 font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-void [--chamfer:10px] disabled:cursor-wait'
                                >
                                    <span aria-hidden className='chamfer absolute inset-0 bg-ignition' />
                                    <span aria-hidden className='chamfer absolute inset-0 origin-right scale-x-0 bg-bone transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:origin-left group-hover:scale-x-100 group-disabled:scale-x-0' />

                                    {status === 'submitting'
                                        ? (
                                            <span className='relative flex items-center gap-3'>
                                                <Asterisk className='size-4 animate-spin' />
                                                Transmitting
                                            </span>
                                        )
                                        : (
                                            <>
                                                <RollText text="Send the brief" className='relative' />
                                                <ArrowUpRight aria-hidden className='relative size-4 transition-transform duration-500 group-hover:rotate-45' />
                                            </>
                                        )}
                                </button>
                            </div>
                        </motion.form>
                    )}
            </AnimatePresence>
        </div>
    )
}
