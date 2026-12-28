import type { Faq } from "@/types";

import { hasEcommerceAndAi } from "@/constants/seo";

const WHAT_WE_DO = hasEcommerceAndAi
  ? "DXL Solutions is an IT solutions agency. We design and build websites, web apps, mobile apps, online stores, AI assistants and automations, and brands, and run marketing and social media."
  : "DXL Solutions designs and builds websites, web apps, mobile apps and brands, and runs marketing and social media.";

/* Questions about the company itself. Shown on the About page and repeated in its schema and in llms.txt, so keep the answers true and self-contained. */
export const companyFaqs: Faq[] = [
  {
    question: "What does DXL Solutions do?",
    answer: `${WHAT_WE_DO} One senior team in Karachi does the work from strategy to launch.`,
  },
  {
    question:
      "Where is DXL Solutions based, and which countries do you work with?",
    answer:
      "We are based in Karachi, Pakistan. We work with companies in the UK, the Gulf, the US and Pakistan, and you can meet us in person in Karachi.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Every project is quoted after a short call, against a written scope with deliverables, timeline and cost. We quote in PKR or USD, and there is no obligation.",
  },
  {
    question: "How does a project start?",
    answer:
      "With a thirty minute call about what you need and your timeline. A written proposal usually follows within a few working days, and then we book the kickoff.",
  },
  {
    question: "Do you take one-off projects or only monthly work?",
    answer:
      "Both. Fixed scope projects suit a defined outcome such as a website, an app release or a brand identity. Monthly retainers suit ongoing content, campaigns, product improvements or design support.",
  },
  {
    question: "Who owns the work when it is finished?",
    answer:
      "You do. You own the code, the files, the accounts and the data, and everything is documented so there is no lock in.",
  },
  {
    question: "Which languages and time zones do you work in?",
    answer:
      "We work in English or Urdu. Our working hours overlap fully with the Gulf and most of the UK day, and US clients get clear async updates.",
  },
];
