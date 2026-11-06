import type { CaseStudy, Discipline, DirectoryEntry } from '@/types'

import { liveProjects } from '@/constants/work'

/*
 * The disciplines the work page filters by, and every project in one list.
 * Featured studies (constants/work.ts) have their own long sections on the page; the case studies below
 * are cards that open into a gallery. Images live in public/images/work/<slug>/.
 */
export const disciplines: { key: Discipline, label: string }[] = [
    { key: 'web', label: "Websites" },
    { key: 'apps', label: "App development" },
    { key: 'brand', label: "Brand identity" },
    { key: 'social', label: "Social media" }
]

export const disciplineLabel = (key: Discipline): string => disciplines.find(item => item.key === key)?.label ?? key

export const caseStudies: CaseStudy[] = [
    {
        slug: 'khussa-mahal',
        name: "Khussa Mahal",
        type: "Footwear brand",
        year: '2025',
        disciplines: ['brand'],
        context: "A heritage identity for handmade khussas, built on old postage stamps.",
        brief: "Khussa Mahal sells authentic South Asian khussas. The identity borrows from vintage Lahore postage stamps and old printed books, so the brand feels inherited rather than invented.",
        made: ["Stamp marks", "Logo and wordmark", "Billboard", "Flag banners", "Posters", "Opening book spread"],
        cover: { src: '/images/work/khussa-mahal/01.webp', width: 1200, height: 1748, alt: "Khussa Mahal, footwear brand" },
        images: [
            { src: '/images/work/khussa-mahal/01.webp', width: 1200, height: 1748, alt: "Khussa Mahal, image 1 of 7" },
            { src: '/images/work/khussa-mahal/02.webp', width: 1200, height: 1748, alt: "Khussa Mahal, image 2 of 7" },
            { src: '/images/work/khussa-mahal/03.webp', width: 1600, height: 1068, alt: "Khussa Mahal, image 3 of 7" },
            { src: '/images/work/khussa-mahal/04.webp', width: 1600, height: 1200, alt: "Khussa Mahal, image 4 of 7" },
            { src: '/images/work/khussa-mahal/05.webp', width: 900, height: 1200, alt: "Khussa Mahal, image 5 of 7" },
            { src: '/images/work/khussa-mahal/06.webp', width: 1600, height: 2400, alt: "Khussa Mahal, image 6 of 7" },
            { src: '/images/work/khussa-mahal/07.webp', width: 1200, height: 1200, alt: "Khussa Mahal, image 7 of 7" }
        ]
    },
    {
        slug: 'burger-cult',
        name: "Burger Cult",
        type: "Cloud kitchen",
        year: '2025',
        disciplines: ['brand', 'social'],
        context: "Blackletter, blue and red for a smash burger cloud kitchen.",
        brief: "A cloud kitchen has no shopfront, so the brand has to live on the foil, the bag and the feed. Burger Cult gets a gothic wordmark, a patterned wrap and a menu that reads like a zine.",
        made: ["Logo", "Burger foil", "Stickers", "Apron", "Menu", "Social posts", "A3 poster"],
        cover: { src: '/images/work/burger-cult/04.webp', width: 1080, height: 1350, alt: "Burger Cult, cloud kitchen" },
        images: [
            { src: '/images/work/burger-cult/01.webp', width: 1600, height: 2000, alt: "Burger Cult, image 1 of 7" },
            { src: '/images/work/burger-cult/02.webp', width: 1080, height: 1350, alt: "Burger Cult, image 2 of 7" },
            { src: '/images/work/burger-cult/03.webp', width: 1080, height: 1350, alt: "Burger Cult, image 3 of 7" },
            { src: '/images/work/burger-cult/04.webp', width: 1080, height: 1350, alt: "Burger Cult, image 4 of 7" },
            { src: '/images/work/burger-cult/05.webp', width: 1600, height: 2400, alt: "Burger Cult, image 5 of 7" },
            { src: '/images/work/burger-cult/06.webp', width: 1200, height: 1500, alt: "Burger Cult, image 6 of 7" },
            { src: '/images/work/burger-cult/07.webp', width: 1200, height: 1500, alt: "Burger Cult, image 7 of 7" }
        ]
    },
    {
        slug: 'spread',
        name: "Spread",
        type: "Burger joint",
        year: '2024',
        disciplines: ['brand', 'social'],
        context: "A custom alphabet, stamps and stickers for a burger joint with a loud voice.",
        brief: "Spread wanted a voice as loud as its burgers. We drew a custom alphabet, a stamp system and a sticker set, then carried them onto bags, signboards and a run of food led social posts.",
        made: ["Custom typeface", "Stamps", "Stickers", "Signboard", "Packaging", "Social posts"],
        cover: { src: '/images/work/spread/04.webp', width: 1080, height: 1350, alt: "Spread, burger joint" },
        images: [
            { src: '/images/work/spread/01.webp', width: 1490, height: 1862, alt: "Spread, image 1 of 7" },
            { src: '/images/work/spread/02.webp', width: 1600, height: 1333, alt: "Spread, image 2 of 7" },
            { src: '/images/work/spread/03.webp', width: 1600, height: 1010, alt: "Spread, image 3 of 7" },
            { src: '/images/work/spread/04.webp', width: 1080, height: 1350, alt: "Spread, image 4 of 7" },
            { src: '/images/work/spread/05.webp', width: 1080, height: 1350, alt: "Spread, image 5 of 7" },
            { src: '/images/work/spread/06.webp', width: 1200, height: 1200, alt: "Spread, image 6 of 7" },
            { src: '/images/work/spread/07.webp', width: 1080, height: 1350, alt: "Spread, image 7 of 7" }
        ]
    },
    {
        slug: 'margherita',
        name: "Margherita",
        type: "Pizza parlour",
        year: '2026',
        disciplines: ['brand', 'social'],
        context: "A warm serif identity and launch posts for a pizza parlour in Lahore.",
        brief: "Margherita opens with a serif wordmark, a pizza box people keep and launch posts that build appetite before the first slice is served.",
        made: ["Logo", "Pizza box", "Launch posts"],
        cover: { src: '/images/work/margherita/01.webp', width: 1080, height: 1350, alt: "Margherita, pizza parlour" },
        images: [
            { src: '/images/work/margherita/01.webp', width: 1080, height: 1350, alt: "Margherita, image 1 of 3" },
            { src: '/images/work/margherita/02.webp', width: 1080, height: 1350, alt: "Margherita, image 2 of 3" },
            { src: '/images/work/margherita/03.webp', width: 1080, height: 1350, alt: "Margherita, image 3 of 3" }
        ]
    },
    {
        slug: 'concrete-chilli',
        name: "Concrete Chilli",
        type: "Apparel house",
        year: '2023',
        disciplines: ['brand'],
        context: "A red wordmark, garment tags and an editorial lookbook for a streetwear label.",
        brief: "Concrete Chilli launched its Blank Season with a red wordmark, garment tags and a lookbook that treats each drop like an issue of a magazine.",
        made: ["Wordmark", "Brand tags", "A3 posters", "Lookbook", "Editorial spreads", "Palette"],
        cover: { src: '/images/work/concrete-chilli/02.webp', width: 1080, height: 1350, alt: "Concrete Chilli, apparel house" },
        images: [
            { src: '/images/work/concrete-chilli/01.webp', width: 1080, height: 1350, alt: "Concrete Chilli, image 1 of 5" },
            { src: '/images/work/concrete-chilli/02.webp', width: 1080, height: 1350, alt: "Concrete Chilli, image 2 of 5" },
            { src: '/images/work/concrete-chilli/03.webp', width: 1200, height: 1500, alt: "Concrete Chilli, image 3 of 5" },
            { src: '/images/work/concrete-chilli/04.webp', width: 1600, height: 1067, alt: "Concrete Chilli, image 4 of 5" },
            { src: '/images/work/concrete-chilli/05.webp', width: 1600, height: 900, alt: "Concrete Chilli, image 5 of 5" }
        ]
    },
    {
        slug: 'mrch',
        name: "MRCH",
        type: "Pop culture store",
        year: '2026',
        disciplines: ['brand', 'social'],
        context: "A playful identity and launch campaign for a pop culture store.",
        brief: "MRCH sells collectibles and pop culture finds. Its identity plays like a game: a bright pixel wordmark, a Game Boy mailer and posts announcing the store at Dolmen Mall.",
        made: ["Logo", "Game Boy mailer", "Packaging", "Launch posts"],
        cover: { src: '/images/work/mrch/04.webp', width: 1200, height: 1500, alt: "MRCH, pop culture store" },
        images: [
            { src: '/images/work/mrch/01.webp', width: 1600, height: 900, alt: "MRCH, image 1 of 5" },
            { src: '/images/work/mrch/02.webp', width: 1600, height: 1600, alt: "MRCH, image 2 of 5" },
            { src: '/images/work/mrch/03.webp', width: 1600, height: 1351, alt: "MRCH, image 3 of 5" },
            { src: '/images/work/mrch/04.webp', width: 1200, height: 1500, alt: "MRCH, image 4 of 5" },
            { src: '/images/work/mrch/05.webp', width: 1080, height: 1350, alt: "MRCH, image 5 of 5" }
        ]
    },
    {
        slug: 'dil-ke-parday',
        name: "Dil Ke Parday",
        type: "Album branding",
        year: '2025',
        disciplines: ['brand'],
        context: "A whole album world: wordmark, vinyl, matchboxes and merch.",
        brief: "For the album Dil Ke Parday we built a visual world beyond the cover: a hand drawn wordmark, vinyl artwork, matchbox art, tees and posters for the release.",
        made: ["Wordmark", "Vinyl cover", "Matchbox art", "Tees", "Posters"],
        cover: { src: '/images/work/dil-ke-parday/02.webp', width: 1350, height: 1350, alt: "Dil Ke Parday, album branding" },
        images: [
            { src: '/images/work/dil-ke-parday/01.webp', width: 1600, height: 1120, alt: "Dil Ke Parday, image 1 of 7" },
            { src: '/images/work/dil-ke-parday/02.webp', width: 1350, height: 1350, alt: "Dil Ke Parday, image 2 of 7" },
            { src: '/images/work/dil-ke-parday/03.webp', width: 1600, height: 1200, alt: "Dil Ke Parday, image 3 of 7" },
            { src: '/images/work/dil-ke-parday/04.webp', width: 1600, height: 1200, alt: "Dil Ke Parday, image 4 of 7" },
            { src: '/images/work/dil-ke-parday/05.webp', width: 1600, height: 901, alt: "Dil Ke Parday, image 5 of 7" },
            { src: '/images/work/dil-ke-parday/06.webp', width: 1600, height: 901, alt: "Dil Ke Parday, image 6 of 7" },
            { src: '/images/work/dil-ke-parday/07.webp', width: 1200, height: 1697, alt: "Dil Ke Parday, image 7 of 7" }
        ]
    },
    {
        slug: 'locate',
        name: "Locate",
        type: "Pop up bazaar",
        year: '2025',
        disciplines: ['brand'],
        context: "An Urdu led identity for a weekend pop up bazaar.",
        brief: "Locate brings small brands together for a weekend. The identity pairs Urdu lettering with flower marks, carried onto tote bags, team tags and entry wristbands.",
        made: ["Logo", "Tote bag", "Team tags", "Wristbands", "Announcement post"],
        cover: { src: '/images/work/locate/01.webp', width: 1600, height: 1096, alt: "Locate, pop up bazaar" },
        images: [
            { src: '/images/work/locate/01.webp', width: 1600, height: 1096, alt: "Locate, image 1 of 3" },
            { src: '/images/work/locate/02.webp', width: 1600, height: 1200, alt: "Locate, image 2 of 3" },
            { src: '/images/work/locate/03.webp', width: 1600, height: 1067, alt: "Locate, image 3 of 3" }
        ]
    },
    {
        slug: 'dosti-machine',
        name: "Dosti Machine",
        type: "Community music event",
        year: '2026',
        disciplines: ['social', 'brand'],
        context: "Game inspired event branding: line up posts, activities and tickets.",
        brief: "Dosti Machine is a community music event. Its line up posts, activity cards and ticketing play off retro handheld games, so every post feels like collecting a card.",
        made: ["Event identity", "Line up posts", "Activities card", "Partner posts", "Ticketing", "Banners"],
        cover: { src: '/images/work/dosti-machine/01.webp', width: 1200, height: 1499, alt: "Dosti Machine, community music event" },
        images: [
            { src: '/images/work/dosti-machine/01.webp', width: 1200, height: 1499, alt: "Dosti Machine, image 1 of 7" },
            { src: '/images/work/dosti-machine/02.webp', width: 1200, height: 1501, alt: "Dosti Machine, image 2 of 7" },
            { src: '/images/work/dosti-machine/03.webp', width: 1200, height: 1501, alt: "Dosti Machine, image 3 of 7" },
            { src: '/images/work/dosti-machine/04.webp', width: 1200, height: 1499, alt: "Dosti Machine, image 4 of 7" },
            { src: '/images/work/dosti-machine/05.webp', width: 1200, height: 1499, alt: "Dosti Machine, image 5 of 7" },
            { src: '/images/work/dosti-machine/06.webp', width: 1200, height: 1499, alt: "Dosti Machine, image 6 of 7" },
            { src: '/images/work/dosti-machine/07.webp', width: 1600, height: 1067, alt: "Dosti Machine, image 7 of 7" }
        ]
    },
    {
        slug: 'house-brew',
        name: "House Brew",
        type: "Music event",
        year: '2024',
        disciplines: ['social', 'brand'],
        context: "Artist reveals, tickets and posters for a live music night.",
        brief: "House Brew needed a campaign that filled a room. We designed artist reveal posts, tickets, banners and A3 posters in one halftone newsprint look.",
        made: ["Artist reveals", "Tickets", "Banners", "A3 posters", "Social posts"],
        cover: { src: '/images/work/house-brew/04.webp', width: 1080, height: 1350, alt: "House Brew, music event" },
        images: [
            { src: '/images/work/house-brew/01.webp', width: 1080, height: 1350, alt: "House Brew, image 1 of 6" },
            { src: '/images/work/house-brew/02.webp', width: 1080, height: 1350, alt: "House Brew, image 2 of 6" },
            { src: '/images/work/house-brew/03.webp', width: 1080, height: 1350, alt: "House Brew, image 3 of 6" },
            { src: '/images/work/house-brew/04.webp', width: 1080, height: 1350, alt: "House Brew, image 4 of 6" },
            { src: '/images/work/house-brew/05.webp', width: 1080, height: 1350, alt: "House Brew, image 5 of 6" },
            { src: '/images/work/house-brew/06.webp', width: 1080, height: 1350, alt: "House Brew, image 6 of 6" }
        ]
    },
    {
        slug: 'mission-ctrl',
        name: "Mission CTRL",
        type: "Music event",
        year: '2025',
        disciplines: ['social'],
        context: "A campaign run like a desktop from 1998.",
        brief: "Mission CTRL ran its whole campaign as an old operating system: pop up warnings for early bird tickets, error dialogs for the line up and a jersey to match.",
        made: ["Early bird posts", "Ticket posts", "Pop up series", "Jersey"],
        cover: { src: '/images/work/mission-ctrl/01.webp', width: 1080, height: 1350, alt: "Mission CTRL, music event" },
        images: [
            { src: '/images/work/mission-ctrl/01.webp', width: 1080, height: 1350, alt: "Mission CTRL, image 1 of 4" },
            { src: '/images/work/mission-ctrl/02.webp', width: 1080, height: 1080, alt: "Mission CTRL, image 2 of 4" },
            { src: '/images/work/mission-ctrl/03.webp', width: 1080, height: 1350, alt: "Mission CTRL, image 3 of 4" },
            { src: '/images/work/mission-ctrl/04.webp', width: 1080, height: 1350, alt: "Mission CTRL, image 4 of 4" }
        ]
    },
    {
        slug: 'no-filter',
        name: "No Filter",
        type: "Caf\u00e9",
        year: '2025',
        disciplines: ['social'],
        context: "Social media, invites and seasonal campaigns for a caf\u00e9.",
        brief: "We run the No Filter feed: menu stories, collaborations, event invites and seasonal posts, along with the menu and the cups.",
        made: ["Social media management", "Event invites", "Menu design", "Cups and tees"],
        cover: { src: '/images/work/no-filter/01.webp', width: 1080, height: 1350, alt: "No Filter, caf\u00e9" },
        images: [
            { src: '/images/work/no-filter/01.webp', width: 1080, height: 1350, alt: "No Filter, image 1 of 3" },
            { src: '/images/work/no-filter/02.webp', width: 1080, height: 1350, alt: "No Filter, image 2 of 3" },
            { src: '/images/work/no-filter/03.webp', width: 1080, height: 1350, alt: "No Filter, image 3 of 3" }
        ]
    },
    {
        slug: 'red-bull-off-the-roof',
        name: "Red Bull Off The Roof",
        type: "Event carousel",
        year: '2024',
        disciplines: ['social'],
        context: "A panoramic carousel for a Red Bull Pakistan event.",
        brief: "A carousel for Off The Roof, designed to be swiped across as one continuous scene.",
        made: ["Carousel post"],
        cover: { src: '/images/work/red-bull-off-the-roof/01.webp', width: 1600, height: 286, alt: "Red Bull Off The Roof, event carousel" },
        images: [
            { src: '/images/work/red-bull-off-the-roof/01.webp', width: 1600, height: 286, alt: "Red Bull Off The Roof, image 1 of 1" }
        ]
    }
]

/* The featured studies, described the same way for the index. */
const featured: Record<string, { context: string, disciplines: Discipline[], year: string, thumb: string }> = {
    'dxl-academy': { context: "Brand, website and launch for a trading institute in Karachi.", disciplines: ['web', 'brand'], year: '2026', thumb: '/images/work/dxl-academy/desktop-home.png' },
    'lanka-coffee': { context: "Website and Shopify store for Sri Lankan specialty coffee in the Netherlands.", disciplines: ['web'], year: '2026', thumb: '/images/work/lanka-coffee/desktop-home.png' },
    'mandarin-kitchen': { context: "Identity, menus, glass and launch campaign for a pan Asian kitchen.", disciplines: ['brand', 'social'], year: '2026', thumb: '/images/work/mandarin-kitchen/meow.png' },
    'axelerate': { context: "An English and Arabic website for a Dubai BIM consultancy.", disciplines: ['web'], year: '2026', thumb: '/images/work/axelerate/desktop-home.png' },
    'breakout': { context: "Drop concepts, tags and campaign art for a clothing label.", disciplines: ['brand', 'social'], year: '2025', thumb: '/images/work/breakout/cafe-sol-stretch.png' },
    'pgbx': { context: "A gold and silver app: live rates, a bar wallet and collection at dealers.", disciplines: ['apps'], year: '2026', thumb: '/images/work/pgbx/mobile-rates.png' }
}

/* Every project, featured first, for the index at the top of the work page. */
export const directory: DirectoryEntry[] = [
    ...liveProjects.map(study => ({
        slug: study.slug,
        name: study.name,
        type: study.sector.split(' / ').pop() ?? study.sector,
        href: `#${study.slug}`,
        featured: true,
        ...featured[study.slug]
    })),
    ...caseStudies.map(study => ({
        slug: study.slug,
        name: study.name,
        type: study.type,
        href: `#case-${study.slug}`,
        featured: false,
        context: study.context,
        disciplines: study.disciplines,
        year: study.year,
        thumb: study.cover.src
    }))
]
