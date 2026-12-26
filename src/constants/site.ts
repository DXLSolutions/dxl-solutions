import type { NavItem, SiteConfig } from '@/types'
import { getOrigin } from '@/lib/window'

export const siteConfig: SiteConfig = {
    name: 'DXL Solutions',
    shortName: 'DXL',
    description: "DXL Solutions is a design and development studio in Karachi. One senior team for strategy, design, engineering and marketing, building brands, websites, mobile apps and campaigns for companies in the UK, the Gulf, the US and Pakistan.",
    tagline: "A design and development studio for brands that intend to go further.",
    placeholder: "Brand, product and growth for companies in the UK, the Gulf, the US and Pakistan.",
    url: getOrigin(),
    email: 'info@dxl.global',
    whatsappNumber: '923339970011',
    whatsappDisplay: '+92 333 997 0011',
    whatsappMessage: "Hello DXL Solutions, I would like to discuss a project.",
    location: "Karachi, Pakistan",
    coordinates: "24.86° N, 67.01° E",
    geo: { latitude: 24.86, longitude: 67.01 }
}

export const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`

export const emailLink = `mailto:${siteConfig.email}`

export const mainNav: NavItem[] = [
    { label: "Services", href: '/services' },
    { label: "Work", href: '/work' },
    { label: "About", href: '/about' },
    { label: "Contact", href: '/contact' }
]

export const routeLabels: Record<string, string> = {
    '/': "Home",
    '/services': "Services",
    '/services/web': "Websites and web apps",
    '/services/apps': "Mobile apps",
    '/services/marketing': "Marketing and social",
    '/services/brand': "Branding and design",
    '/work': "Work",
    '/about': "About",
    '/contact': "Start a project",
    '/privacy': "Privacy"
}
