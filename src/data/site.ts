// Site copy and links in one place, so text changes don't touch the components.
// Anything in [brackets] is a placeholder to fill before launch; an empty value is not rendered.
// English copy; src/data/site.es.ts mirrors every export in Spanish (src/data/i18n.ts picks one).

import baskionShot from '../assets/projects/baskion.png';
import cdevShot from '../assets/projects/cdev.png';
import compissShot from '../assets/projects/compiss.png';

export const site = {
  name: 'Mario Perera',
  handle: 'sr_perera',
  url: 'https://srperera.com',
  title: 'Mario Perera — Welcome to the SaaS-Killing World',
  description:
    'I teach you to work with AI and to build systems, services and products with it. Free guides, and help for teams.',
  readers: '', // reader count not given yet: the hero line is hidden while empty
  // Sign-ups also open Substack; PUBLIC_SUBSTACK_URL overrides it.
  substackUrl: import.meta.env.PUBLIC_SUBSTACK_URL || 'https://srperera.substack.com',
  // srperera-api Worker (workspace contract sb-01-01): POST /lead, GET /posts.
  apiUrl: 'https://api.srperera.com',
  // The training's page (juniorroadmap S01-B04 report): one URL, its language comes from the browser, no /es/.
  trainingUrl: 'https://juniorroadmap.com/',
  // Turnstile widget for srperera.com (public). PUBLIC_TURNSTILE_SITE_KEY overrides it, e.g. with Cloudflare's
  // always-pass test key 1x00000000000000000000AA for a local preview (the real key only works on srperera.com).
  turnstileSiteKey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '0x4AAAAAAFnzmA4SBYec9Uqi',
};

// From the community panel (workspace contract sb-01-02); GitHub is not in the panel.
export const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/sr_perera/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@sr_perera_' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mario-sr-perera-b30921237' },
  { name: 'X', url: 'https://x.com/mariosrperera' },
  { name: 'Substack', url: 'https://srperera.substack.com' },
  { name: 'GitHub', url: 'https://github.com/elmayii' },
];

export const steps = [
  {
    title: 'Watch a reel',
    text: 'Each reel takes apart one paid app or service and shows how to build it yourself.',
  },
  {
    title: 'Comment the keyword',
    text: 'Comment the word on screen, like PLAYBOOK. My bot answers in your DMs.',
  },
  {
    title: 'Get the guide by email',
    text: 'Leave your email in the chat. The prompts land in your inbox a minute later.',
  },
];

export const series = [
  {
    name: 'SaaS Kill #N',
    formula: 'Stop paying for [app]. Build it in [time].',
    text: 'One subscription per episode, rebuilt with AI, with what it really costs to run.',
  },
  {
    name: "Don't pay for this",
    formula: '[Service] charges $X for [task]. Do this instead.',
    text: 'Expensive services taken apart step by step, so you can do the job yourself.',
  },
  {
    name: 'Boring Apps #N',
    formula: 'This boring app costs $X. Once.',
    text: 'Small apps you pay for once. The free version solves the problem, and how I built it is free too.',
  },
  {
    name: 'AI Money Radar',
    formula: 'Cash for AI builders. Every Monday.',
    text: 'Hackathons, grants and credits that are open right now, checked on their official pages.',
  },
];

export const builds = [
  {
    name: 'VivoBot',
    stack: 'AGENT · NESTJS · REDIS · OPENAI',
    text: "A WhatsApp agent that walks VivoFácil's field workers through every work order.",
    image: '/images/builds/vivobot.jpg',
    alt: 'VivoBot guiding a field worker through a work order in WhatsApp',
    position: 'top',
  },
  {
    name: 'DocAI',
    stack: 'WEB APP · NEXT.JS · SHADCN',
    text: 'Builds business documents from templates, so an agency stops writing them by hand.',
    image: '/images/builds/docai.jpg',
    alt: 'DocAI document list for an automations agency',
    position: '22% center',
  },
  {
    name: 'CompraChat',
    stack: 'ASSISTANT · PYTHON · OPENAI · PLAYWRIGHT',
    text: 'A shopping assistant that finds the lower price for shoppers in Spain.',
    image: '/images/builds/comprachat.jpg',
    alt: 'CompraChat comparing product prices',
    position: 'center',
  },
];

// Current projects on the home (DECISIONS 2026-10-28); each line comes from the project's own site or README.
// Screenshots taken 2026-10-28 (site hero; CDev: README header on GitHub).
export const projects = [
  {
    name: 'Baskion',
    image: baskionShot,
    url: 'https://baskioninnovation.com',
    text: 'Cloud, AI and product projects that make your company more efficient.',
    cta: 'Visit Baskion',
  },
  {
    name: 'CDev',
    image: cdevShot,
    url: 'https://github.com/elmayii/cdev',
    text: 'Coding agents work in sessions. CDev turns those sessions into continuous development.',
    cta: 'See it on GitHub',
  },
  {
    name: 'Compiss',
    image: compissShot,
    url: 'https://compiss.es',
    text: 'Find a room by compatibility, list one for free or hand over its management.',
    cta: 'Visit Compiss',
  },
];

// Contact doors of the "work with me" section (no longer on the home; kept for «Let's talk», Batch 08).
export const doors = [
  {
    kicker: 'YOUR BUSINESS SELLS, BUT IT HIT A CEILING',
    title: 'Growth Partner with Baskion',
    text: 'We automate what you already do so you can serve more clients with the same team. We get paid only on results.',
    cta: 'Apply as a partner',
    href: 'mailto:mariomanuel.pereravaldes@gmail.com?subject=Growth%20Partner',
  },
  {
    kicker: 'YOUR TEAM PAYS FOR LICENSES IT COULD BUILD',
    title: 'Team training with the CDEV method',
    text: 'I teach your team to build with AI: understand the service, give the AI the context, centralize the data. Then you stop buying what you can build.',
    cta: 'Book a team session',
    href: 'mailto:mariomanuel.pereravaldes@gmail.com?subject=Team%20training',
  },
];

// Interface copy of the components and pages.
export const ui = {
  dateLocale: 'en-US',
  header: {
    home: 'Mario Perera, home',
    nav: 'Main',
    read: 'Read',
    builds: 'Projects',
    training: 'Training',
    work: 'Work with me',
    subscribe: 'Subscribe',
    switch: 'ES', // link to the same page in the other language
    switchName: 'Español',
  },
  footer: { nav: 'Social', privacy: 'Privacy' },
  latest: {
    eyebrow: 'From the newsletter',
    title: 'The latest cut.',
    contents: 'Contents',
    new: 'New',
    read: 'Read →',
  },
  projects: { eyebrow: 'Projects', title: "Projects I'm working on now.", shot: 'Screenshot of' },
  talk: {
    eyebrow: 'Get in touch',
    title: "Let's talk.",
    text: 'Baskion and its business lines, a harness so your development team works together on one method (CDev), or anything else about what I do.',
    emailLabel: 'Prefer email?',
    email: 'hello@srperera.com',
    name: 'Name',
    yourEmail: 'Email',
    topic: "What's this about?",
    topics: { baskion: 'Baskion and its business lines', harness: 'A harness for your dev team (CDev)', other: 'Something else' },
    message: 'Tell me a bit more',
    button: 'Send it',
    errors: {
      name: 'Tell me your name.',
      email: 'Enter a valid email address.',
      topic: "Pick what it's about.",
      message: 'Write a message.',
      wait: 'One moment: the human check is still loading. Try again.',
      invalid: "Something in the form doesn't look right. Check it and try again.",
      forbidden: 'The human check failed. Try again.',
      limited: 'Too many tries. Wait a minute and try again.',
      failed: "It didn't go through. Try again in a minute, or write to hello@srperera.com.",
    },
    sent: "Sent. I'll reply from hello@srperera.com.",
  },
  hero: {
    kicker: 'Free newsletter · weekly builds',
    welcome: 'Welcome to the',
    lede: 'I teach you to work with AI and to build systems, services and products with it from the start.',
    readers: 'readers · free, no spam',
    photoAlt: 'Mario Perera presenting in front of a screen',
  },
  // The card under the hero (Batch 15). Eyebrow and title are juniorroadmap's own; no prices: they live on the destination.
  training: {
    eyebrow: 'A training by Mario Perera',
    title: 'Discover your role of the future',
    text: "Junior or senior, it doesn't matter: it isn't an AI course, it's learning to use AI on a foundation of knowledge.",
    cta: 'See the training',
  },
  guides: { title: 'How the free guides work', step: 'STEP' },
  series: {
    eyebrow: 'The series',
    title: 'Four series. One enemy: the monthly bill.',
    receipt: 'Example of a monthly software bill being cut',
    bill: 'YOUR SOFTWARE BILL',
    perMonth: '/ MONTH',
    instead: '→ my own DM bot',
    total: 'NOW YOU PAY',
    caption: 'ManyChat Pro, monthly plan, Sep 2026.',
    latest: 'Latest',
    read: 'Read →',
  },
  builds: {
    eyebrow: 'Proof',
    title: "Things I've built",
    github: 'See my GitHub →',
    also: 'Also: the Holnix app for Shopify, my AutoML thesis, CDEV (agentic development, in the open) and Compiss.',
  },
  work: { eyebrow: 'For companies', title: 'Two ways to work with me' },
  about: {
    title: "I don't have superpowers. I grew up with AI.",
    text: "I'm a software engineer, and I've been learning with AI since the start of my career. You know your job and your business better than I do; I know how to build with AI. I build in public: CDEV, Compiss and Baskion Innovation with my team.",
    markAlt: "The word SaaS struck through, Mario Perera's mark",
  },
  // /privacy (2026-11-04). What it says traces to api/ (D1 `people`/`requests`, Cloudflare Email), functions/ (`lang` cookie) and Layout.astro (Google Fonts).
  privacy: {
    title: 'Privacy · Mario Perera',
    description: 'What srperera.com collects, why, who processes it and how to delete it.',
    h1: 'Privacy policy',
    updated: 'Last updated: 6 November 2026',
    sections: [
      {
        h: 'Who is responsible',
        p: ['Mario Manuel Perera Valdés (Mario Perera). Write to hello@srperera.com for anything about your data.'],
      },
      {
        h: 'What I collect and why',
        p: [
          'Subscribe and guide forms: your email, where you came from (web, Instagram or TikTok), the guide you asked for and when you gave consent. I use them to send you what you asked for and my emails. Legal basis: your consent.',
          "«Let's talk» form: your name, email, topic and message. I use them only to answer you. Legal basis: your request.",
          'Cloudflare Turnstile checks that a form is sent by a person, not a bot. The only cookie this site sets is «lang», which remembers your language. No ads, no tracking.',
        ],
      },
      {
        h: 'Who processes it',
        p: [
          "Cloudflare hosts the site, stores the data and sends the emails. If you subscribe to the newsletter, Substack handles that subscription under its own privacy policy. Both may process data outside the EU under the European Commission's standard contractual clauses. The typefaces load from Google Fonts, so Google receives your IP address when you open a page, under its own privacy policy. I never sell your data.",
        ],
      },
      {
        h: 'How long',
        p: ['Until you unsubscribe or ask me to delete it. Messages from the contact form, for as long as the conversation needs.'],
      },
      {
        h: 'Your rights',
        p: [
          'You can access, correct or delete your data, object to or limit its use, take it with you and withdraw your consent at any time: write to hello@srperera.com. If you think I am not handling it well, you can complain to the Spanish Data Protection Agency (aepd.es).',
        ],
      },
    ],
  },
  welcome: {
    title: "You're in · Mario Perera",
    eyebrow: 'Subscribed',
    h1: "You're in.",
    lede: 'One last step: confirm your subscription in the Substack tab that just opened.',
    noTab: 'No new tab?',
    subscribe: 'Subscribe on Substack',
  },
  form: {
    label: 'Your email',
    placeholder: 'Enter your email',
    button: 'Subscribe',
    consent: 'I agree to get emails from the organization. Unsubscribe anytime.',
    privacy: 'Privacy policy',
    email: 'Enter a valid email address.',
    noConsent: 'Tick the box so I can email you.',
    wait: 'One moment: the human check is still loading. Try again.',
    invalid: "That email doesn't look right. Check it and try again.",
    forbidden: 'The human check failed. Try again.',
    limited: 'Too many tries. Wait a minute and try again.',
    failed: 'Something went wrong. Try again in a minute.',
    sent: '',
    already: '',
  },
};
