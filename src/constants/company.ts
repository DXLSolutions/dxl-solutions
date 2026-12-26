import type {
    CityClock,
    EngagementModel,
    Founder,
    ProcessStep,
    Reason
} from '@/types'

export const capabilities: string[] = [
    "Websites",
    "Web apps",
    "iOS apps",
    "Android apps",
    "Ecommerce stores",
    "AI assistants",
    "Workflow automation",
    "Brand identity",
    "Design systems",
    "SEO",
    "Paid media",
    "Social content"
]

export const missionLines: { index: string, title: string, text: string }[] = [
    { index: '01', title: "Blueprint", text: "Define the mission." },
    { index: '02', title: "Assembly", text: "Build to spec." },
    { index: '03', title: "Launch", text: "Go live. Stay in orbit." }
]

export const processSteps: ProcessStep[] = [
    { title: "Discover", text: "A short call, then focused discovery on your goals, your audience and what success looks like. You get a written scope and quote." },
    { title: "Design", text: "Strategy becomes something you can see and click. We test the important parts early, while change is still easy." },
    { title: "Build", text: "Engineering in short cycles, with a live review link every week. No black box, no surprises." },
    { title: "Grow", text: "Launch is the start. We measure what happens, improve what matters and keep brand and product moving together." }
]

export const reasons: Reason[] = [
    { title: "Senior people on your project", text: "The people on the first call are the people doing the work. No handoff to a junior team once the contract is signed." },
    { title: "One IT partner instead of five suppliers", text: "Web, apps, ecommerce, AI and brand come from the same team, so your website, your store and your automations all fit together." },
    { title: "A Karachi team with an international standard", text: "The same standard of work whether you are in London, Dubai or down the road in Clifton." },
    { title: "Comfortable across time zones", text: "Our working hours overlap fully with the Gulf and most of the UK day. US clients get clear async updates, with overlap where it matters." }
]

export const karachiPoints: string[] = [
    "Meet us in person in Karachi",
    "Work in English or Urdu",
    "Quotes in PKR or USD",
    "Local market knowledge, international finish"
]
export const principles: Reason[] = [
    { title: "Senior from start to finish", text: "Experienced people lead the work and do the work, and you always know who is responsible." },
    { title: "One team, one plan", text: "Web, app, AI, brand and marketing decisions are made together, so nothing falls between disciplines or vendors." },
    { title: "Clarity over volume", text: "Fewer, stronger ideas explained simply. Clear scopes, realistic timelines and reports without jargon." },
    { title: "Built for you to own", text: "You own the code, the files, the accounts and the data. Everything is documented, so there is no lock in." },
    { title: "Craft in the details", text: "We care about accessibility, performance and the small interactions people notice without knowing why." },
    { title: "Measured, then improved", text: "Measurement is set up before launch, and what we learn decides what we do next." }
]

export const engagementModels: EngagementModel[] = [
    {
        title: "Fixed scope projects",
        text: "For a defined outcome: a website, an app release, a brand identity or a launch campaign. Scope, timeline and quote are agreed in writing before work starts, with weekly progress reviews.",
        points: ["Written scope and quote", "Dated plan with milestones", "Weekly reviews on a live link", "Full handover at the end"]
    },
    {
        title: "Monthly retainers",
        text: "For ongoing work: content, campaigns, product improvements or design support. You reserve part of the team every month and we plan the work together.",
        points: ["Monthly plan and priorities", "A consistent team that knows your brand", "Monthly review and report", "Flexible as your needs change"]
    }
]

export const projectStart: ProcessStep[] = [
    { title: "A short call", text: "Thirty minutes to understand what you need, your timeline and whether we are the right fit." },
    { title: "Scope and quote", text: "A written proposal with deliverables, timeline and cost, usually within a few working days." },
    { title: "Kickoff", text: "We book the kickoff, set up shared channels and start the work." }
]
export const nextSteps: string[] = [
    "Send a short description of your project with the form, by email or on WhatsApp.",
    "We have a short call about your goals, timeline and budget.",
    "You receive a written scope and quote, with no obligation."
]

export const cityClocks: CityClock[] = [
    { city: "Karachi", code: 'KHI', timeZone: 'Asia/Karachi' },
    { city: "Dubai", code: 'DXB', timeZone: 'Asia/Dubai' },
    { city: "London", code: 'LON', timeZone: 'Europe/London' },
    { city: "New York", code: 'NYC', timeZone: 'America/New_York' }
]

export const serviceOptions: string[] = [
    "Websites and web apps",
    "Mobile apps",
    "Ecommerce",
    "AI and automation",
    "Branding and design",
    "Marketing and social",
    "Not sure yet"
]

export const timelineOptions: string[] = [
    "As soon as possible",
    "In the next 3 months",
    "Later this year",
    "Just exploring"
]

/* Leave name empty to show the founder by role only; fill it in and it appears on the About page. */
export const founder: Founder = {
    name: "",
    role: "Founder",
    photo: {
        src: '/images/about/founder.jpg',
        alt: "The founder of DXL Solutions holding a glowing orange DXL X mark above his open hand",
        position: '58% 30%'
    }
}