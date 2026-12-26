import type { WorkStudy } from '@/types'

/*
 * Real, shipped client work. Screens in public/images/work/<slug>/ are captures of the live site and
 * the photography comes from the client's own site.
 */
export const liveProjects: WorkStudy[] = [
    {
        slug: 'dxl-academy',
        index: '01',
        name: "DXL Academy",
        sector: "Education / Digital markets",
        location: "Karachi, Pakistan",
        brief: "Brand, website and launch for an institute that teaches crypto, forex, AI and Web3 the institutional way.",
        challenge: "Trading education in Pakistan is crowded with tip groups and one off courses. DXL needed to read as a serious institute from the first second, explain a twelve week, four level curriculum without jargon, and turn interest into applications for its first cohort.",
        approach: [
            "A Vertex mark and a midnight blue identity that feels like a trading desk, not a hype channel",
            "A cinematic homepage with a live market ticker, the opportunity in numbers and a clear path from first chart to funded desk",
            "Academy, curriculum and Learn pages written for search, so students find DXL when they look for a course in Karachi",
            "A fellowship kit, an enquiry flow and a WhatsApp community that turn visitors into Cohort 01 applications"
        ],
        scope: ["Brand identity", "Website design and build", "Visual direction", "Fellowship kit", "SEO content"],
        services: ['brand', 'web', 'marketing'],
        photo: {
            src: '/images/work/dxl-academy/desk-community.webp',
            alt: "DXL community members working together in the academy lounge",
            position: '50% 50%'
        },
        cover: {
            desktop: '/images/work/dxl-academy/desktop-home.png',
            mobile: '/images/work/dxl-academy/mobile-home.png',
            domain: 'dxl.academy'
        },
        palette: [
            { name: "Midnight", hex: '#07080E' },
            { name: "Desk navy", hex: '#101A3C' },
            { name: "Vertex blue", hex: '#2756C8' },
            { name: "Signal ice", hex: '#A9BEEB' }
        ],
        live: {
            client: "DXL, a Yousuf Dewan Companies project",
            year: '2026',
            url: 'https://www.dxl.academy/',
            domain: 'dxl.academy'
        }
    },
    {
        slug: 'pgbx',
        index: '02',
        name: "PGBX",
        sector: "Fintech / Gold and silver app",
        location: "Pakistan",
        brief: "A customer app for Pakistan Gold Bullion Exchange: live gold and silver rates, whole 999.0 bars held in a wallet, and collection at PGBX dealers.",
        challenge: "Buying gold in Pakistan usually means a trip to the sarafa market, a rate read off a board and a receipt in tola, masha and ratti. PGBX needed an app that shows the day's price openly, sells whole bars in a Shariah compliant way, keeps them safe for the customer and hands them over at any of 250 dealers.",
        approach: [
            "A deep green and gold look built around a coin mark with the crescent and star, Shariah compliant from the first screen",
            "Live gold and silver rates per tola and per gram, refreshed every 10 seconds and free to browse without an account",
            "Log in with a one-time code by SMS or WhatsApp, then buy whole 999.0 bars and hold them in a wallet",
            "A free jewellery worth calculator in grams, tola, masha and ratti, plus doorstep appraisal, gifting and collection at dealers"
        ],
         scope: ["Product design", "Mobile app design and build", "Live rates", "Wallet and checkout", "Services and calculators"],
        services: ['apps'],
        photo: {
            src: '/images/work/pgbx/mobile-splash.png',
            alt: "The PGBX splash screen with the gold coin mark on deep green: Pakistan Gold Bullion Exchange",
            position: '50% 45%'
        },
        screens: {
            left: '/images/work/pgbx/mobile-splash.png',
            front: '/images/work/pgbx/mobile-rates.png',
            right: '/images/work/pgbx/mobile-services.png',
            mark: '/images/work/pgbx/coin.svg'
        },
        palette: [
            { name: "Vault", hex: '#06281A' },
            { name: "Bullion green", hex: '#0B4A2C' },
            { name: "Gold", hex: '#C8962B' },
            { name: "Paper", hex: '#F4F2EC' }
        ],
        live: {
            client: "Pakistan Gold Bullion Exchange",
            status: "In testing"
        }
    },
    {
        slug: 'kartz',
        index: '03',
        name: "Kartz.pk",
        sector: "Consumer electronics / Shopify store",
        location: "Karachi, Pakistan",
        brief: "We developed a custom Shopify theme and Kartz Installment, our own unlisted Shopify app, for a Karachi-based store selling mobile phones, LED TVs, and home appliances, featuring built-in, plan-based EMI functionality.",
        challenge: "Most Karachi shoppers buy phones, ACs and fridges in cash at a market, or on instalments arranged by hand over the phone. Kartz needed a store that felt as bold as a high street shop, sold almost 300 products from fifteen brands with Check & Pay at the door, and let customers apply for monthly instalments on any product without leaving the page.",
        approach: [
            "A custom Shopify theme in signal yellow, ink black and red, with a heavy italic display face and a hero that reads On the move",
            "Filters by brand, category, capacity, screen size, RAM and storage, plus compare, wishlist and a WhatsApp first contact path",
            "Kartz Installment, an unlisted Shopify app built only for this store: plan based EMI over 3, 6, 9 or 12 months with 30% on delivery, the markup, total and every due date shown before applying",
            "A private dashboard where the Kartz team reviews and approves applications, while customers follow theirs with a KZA- ID on the Track your order page"
        ],
        scope: ["Custom Shopify theme", "Shopify app development", "Instalment (EMI) plans", "Admin dashboard", "Store setup and catalogue", "SEO content"],
        services: ['ecommerce', 'web', 'apps'],
        photo: {
            src: '/images/work/kartz/desktop-home.png',
            alt: "The Kartz.pk homepage in yellow with the headline On the move and an LED TV",
            position: '50% 30%'
        },
        cover: {
            desktop: '/images/work/kartz/desktop-home.png',
            mobile: '/images/work/kartz/mobile-home.png',
            domain: 'kartzpk.com'
        },
        palette: [
            { name: "Signal yellow", hex: '#FFC000' },
            { name: "Ink", hex: '#0E0F14' },
            { name: "Bargain red", hex: '#FB1414' },
            { name: "Cream", hex: '#F4EEE5' }
        ],
        live: {
            client: "Kartz.pk",
            year: '2026',
            url: 'https://kartzpk.com/',
            domain: 'kartzpk.com'
        }
    },
    {
        slug: 'lanka-coffee',
        index: '04',
        name: "Lanka Coffee",
        sector: "Specialty coffee / E-commerce",
        location: "Gouda, Netherlands",
        brief: "Website and online shop for a Dutch importer bringing traceable specialty coffee from small Sri Lankan farms to Europe.",
         challenge: "Lanka Coffee is the only company in Europe importing these Sri Lankan beans, and it works directly with more than 800 farmers. The site had to make that story felt in one scroll, sell three coffees to home brewers, and open a second door for offices, hospitality and green bean buyers, in Dutch and English.",
        approach: [
            "An editorial look in linen, espresso and blush, with a serif that mixes capitals and italics like a menu card",
            "A split hero, ground coffee beside the harvest, carrying the line Traceable from the soil to the soul",
            "A shop for Mosa, Silky and Salomé connected to Shopify, with free shipping in the Netherlands from 50 euros",
            "Separate paths for business, office coffee and green beans, plus mission and impact pages and the Lanka Academy journal"
        ],
        scope: ["Website design and build", "Shopify integration", "Dutch and English", "Art direction", "SEO content"],
        services: ['web', 'ecommerce', 'marketing'],
        photo: {
            src: '/images/work/lanka-coffee/farmer.jpg',
            alt: "A coffee picker with a basket of red cherries in the misty Sri Lankan hills",
            position: '60% 45%'
        },
        palette: [
            { name: "Espresso", hex: '#231A17' },
            { name: "Roast", hex: '#4A1E1B' },
            { name: "Blush", hex: '#DCC3B6' },
            { name: "Linen", hex: '#EDE5D8' }
        ],
        live: {
            client: "Lanka Coffee and Spices",
            year: '2026',
            url: 'https://lanka-coffee.com/en',
            domain: 'lanka-coffee.com'
        }
    },
    {
        slug: 'mandarin-kitchen',
        index: '05',
        name: "Mandarin Kitchen",
        sector: "Brand identity / Chinese takeout",
        location: "Karachi, Pakistan",
        brief: "A full brand identity for a pan Asian kitchen opening in Karachi, from the storefront glass to the napkin on the table.",
        challenge: "Chinese takeout in Karachi tends to look the same: a red sign, a dragon and a long menu. Mandarin Kitchen needed to feel like a modern Eastern restaurant worth crossing the city for, and build anticipation before the doors opened.",
        approach: [
            "A tall, sharp display wordmark with a crossed H, paired with 橘子, the Chinese for mandarin",
            "A round lattice window seal as the mark, used on menus, cards, glass and packaging",
            "Lacquer red and oxblood with rice paper white, carried by peony and dragon line art",
            "An opening campaign of billboards and transit posters announcing it is coming soon to Karachi"
        ],
        scope: ["Brand identity", "Logo and seal", "Menu design", "Signage and glass art", "Launch campaign", "Uniform and packaging"],
        services: ['brand', 'marketing'],
        photo: {
            src: '/images/work/mandarin-kitchen/meow.png',
            alt: "The red Mandarin poster with the wordmark and 橘子 in white over a dragon",
            position: '50% 30%'
        },
        palette: [
            { name: "Lacquer", hex: '#E01E22' },
            { name: "Oxblood", hex: '#7A2228' },
            { name: "Lantern", hex: '#5E0204' },
            { name: "Rice paper", hex: '#F3F0EA' }
        ],
        live: {
            client: "Mandarin Kitchen",
            status: "Opening soon"
        }
    },
    {
        slug: 'axelerate',
        index: '06',
        name: "Axelerate Engineering",
        sector: "Engineering / BIM consultancy",
        location: "Dubai, UAE",
        brief: "Website for a Dubai engineering consultancy delivering BIM modeling, point clouds, shop drawings and visualization to clients worldwide.",
        challenge: "Axelerate works with architects and contractors around the world, much of it won through Upwork and LinkedIn. The site had to look as precise as the models the team builds, explain seven technical services in plain language and turn visits into booked consultations, in English and Arabic.",
        approach: [
            "A black and gold look drawn from the AXE mark, with glowing wireframe buildings in place of stock photos",
            "A page for each of the seven services, from BIM modeling and point clouds to Unreal Engine and staffing",
            "A free consultation button in the header and a meeting booking on every page",
            "English and Arabic versions, with process, jobs and blog pages written for search"
        ],
        scope: ["Website design and build", "English and Arabic", "Service pages", "3D visual direction", "SEO content"],
        services: ['web', 'marketing'],
        photo: {
            src: '/images/work/axelerate/desktop-about.png',
            alt: "Glowing gold wireframe towers on the Axelerate Engineering about page",
            position: '70% 40%'
        },
        palette: [
            { name: "Onyx", hex: '#050505' },
            { name: "Bronze", hex: '#B8933A' },
            { name: "Gold", hex: '#E2C462' },
            { name: "Ivory", hex: '#F2F0EA' }
        ],
        live: {
            client: "Axelerate Engineering",
            status: "Live",
            url: 'https://axelerate-axe.com/',
            domain: 'axelerate-axe.com'
        }
    },
    {
        slug: 'breakout',
        index: '07',
        name: "Breakout Pakistan",
        sector: "Brand identity / Clothing",
        location: "Pakistan",
        brief: "Identity and campaign art direction for Breakout, a Pakistani clothing label, across two drops: Flight 24 and Café Sol.",
        challenge: "Breakout needed every drop to feel like its own world while still reading as one label. The FW 2025 drop had to sell minimal winter fits with bold energy, and the next one had to gather the same crowd around coffee, culture and connection.",
        approach: [
            "BKT, a short mark with a plane cut into the B, run as a fictional airline for the Flight 24 drop",
            "A passenger card for every look, with season, style number and seat, stamped approved",
            "A set of luggage tags, from First Class to Fly Safely, and a boarding gate built for the shoot",
            "Café Sol, a softer wordmark with a sun in the O, shot on warm brown and green studio sets"
        ],
        scope: ["Brand identity", "Logo and wordmarks", "Drop concepts", "Campaign art direction", "Tags and packaging", "Social media posts"],
        services: ['brand', 'marketing'],
        photo: {
            src: '/images/work/breakout/cafe-sol-stretch.png',
            alt: "A model in a sage sweatshirt stretching on a warm brown studio set for the Café Sol drop",
            position: '50% 60%'
        },
        palette: [
            { name: "Boarding", hex: '#EDE04A' },
            { name: "Jet", hex: '#111111' },
            { name: "Stamp", hex: '#D9261C' },
            { name: "Paper", hex: '#F2F1EC' }
        ],
        live: {
            client: "Breakout Pakistan",
            year: '2025'
        }
    }
]

/* Everything the site lists. */
export const allWork: WorkStudy[] = [...liveProjects]

/* The badge a project carries: an app, a live website or a brand identity. */
export const projectLabel = (study: WorkStudy): string => {
    if (study.screens) return 'App project'

    return study.live?.url ? 'Live project' : 'Brand project'
}

export const workDisclaimer = "Websites, apps, shops and brand identities we built for real clients in Pakistan, the Netherlands and the UAE, shown with captures of the live work and the clients' own imagery."
