// HAUTEK page copy.
// OWNER: edit all wording here. Short, plain sentences.
// No exclamation marks. Headlines under 8 words.
// The sections loop over these lists, so reorder or reword freely.

export const hero = {
  // One large headline. Keep it under 8 words.
  title: 'Built by us. Built for you.',
  // One supporting sentence.
  intro:
    'HAUTEK is a software startup in Malawi. We make our own apps, and we build software for businesses with the same care.',
  primaryCta: { label: 'See our products', href: '#products' },
  secondaryCta: { label: 'Build with us', href: '#contact' },
};

export const whyUs = {
  eyebrow: 'Why we exist',
  // One large statement paragraph, one to three sentences.
  statement:
    'HAUTEK started as a few friends building software together. We wanted businesses to get software that is reliable, honest and fairly priced, and built to serve them for years. That is still the whole idea.',
  principles: [
    {
      title: 'Reliable',
      text: 'We build software that keeps working, long after launch day.',
    },
    {
      title: 'Honest',
      text: 'We say what something costs, how long it takes, and why.',
    },
    {
      title: 'Fairly priced',
      text: 'A small team means you pay for the work, not the overhead.',
    },
  ],
};

export const services = {
  eyebrow: 'For businesses',
  heading: 'We build for you too',
  intro:
    'Client work sits alongside our own products. If your project fits one of these, we can help.',
  items: [
    {
      // The id doubles as a deep-link anchor for the footer's Services column.
      id: 'mobile-apps',
      index: '01',
      title: 'Mobile Apps',
      text: 'iOS and Android apps, from first sketch to the app stores.',
    },
    {
      id: 'websites',
      index: '02',
      title: 'Websites',
      text: 'Fast, clear websites that say what you do and win trust.',
    },
    {
      id: 'web-applications',
      index: '03',
      title: 'Web Applications',
      text: 'Tools your team and customers use every day, in the browser.',
    },
    {
      id: 'custom-software',
      index: '04',
      title: 'Custom Software',
      text: 'Systems shaped around how your business already works.',
    },
  ],
  // One call to action for the whole section, closing the list.
  cta: { label: 'Start a project', href: '#contact' },
};

export interface Product {
  slug: string;
  title: string;
  text: string;
  about: string;
  href: string;
  cta: string;
  status?: string;
  link?: { label: string; href: string };
  screenshots?: { src: string; alt: string }[];
}

export const products: {
  eyebrow: string;
  heading: string;
  intro: string;
  items: Product[];
} = {
  eyebrow: 'Products',
  heading: 'What we are building',
  intro: 'Our own apps, designed and built by us. Screens show sample content.',
  // The slug drives the project page (/projects/<slug>) built by
  // src/pages/projects/[slug].astro. `about` is a brief explainer
  // sourced from each project's Privacy Policy; the card href must
  // match the slug, and each project's documents live at
  // /terms/<slug> and /privacy/<slug>.
  //
  // Optional fields, shown only once you fill them in:
  //   status: 'Beta'  (or 'Live', 'In development'. Use the true one.)
  //   link: { label: 'Get it on Google Play', href: 'https://...' }
  //   screenshots: [{ src: '/products/serafim-1.png', alt: 'The feed' }]
  //     (put the image files in public/products/)
  items: [
    {
      slug: 'serafim',
      title: 'Serafim',
      text: 'A social app for communities: posts, reactions and real-time chat.',
      about:
        'Serafim is a social app for communities. You sign in with email or Google, build a profile with your display name, bio and interests, and add friends. Posts, comments and reactions called sparks fill your feed, and groups and circles organise your people. Real-time chat keeps the conversation going, with backups you can save to Google Drive. The app collects no precise location, and you can delete your account and data when you leave.',
      href: '/projects/serafim',
      screenshots: [
        { src: '/products/serafim-1.webp', alt: 'Serafim feed with a post about a hike' },
        { src: '/products/serafim-2.webp', alt: 'Serafim chat with photos and a shared post' },
        { src: '/products/serafim-3.webp', alt: 'Serafim circles to join' },
        { src: '/products/serafim-4.webp', alt: 'Serafim post with comments and replies' },
      ],
      cta: 'Product details',
    },
    {
      slug: 'hitarujp',
      title: 'HitaruJP',
      text: 'A Japanese language app with curated videos matched to your level.',
      about:
        'HitaruJP is a Japanese language app built around curated videos. You set your JLPT level, and the app recommends videos that fit it. Watch with transcripts on YouTube, save sentences, and grow vocabulary and flashcards through review sessions. AI explanations break down what you are reading. Progress tracks your activity days, and the backend stores no email addresses.',
      href: '/projects/hitarujp',
      screenshots: [
        { src: '/products/hitarujp-1.webp', alt: 'HitaruJP home with today\'s goal and video picks' },
        { src: '/products/hitarujp-2.webp', alt: 'HitaruJP dialogue with a word meaning open' },
        { src: '/products/hitarujp-3.webp', alt: 'HitaruJP flashcard review' },
        { src: '/products/hitarujp-4.webp', alt: 'HitaruJP fox companion and experience points' },
        { src: '/products/hitarujp-5.webp', alt: 'HitaruJP library of videos, books and dialogues' },
        { src: '/products/hitarujp-6.webp', alt: 'HitaruJP profile with day streak' },
      ],
      cta: 'Product details',
    },
  ],
};

// The Team section and its nav link stay hidden while this list is
// empty. Add real people only, for example:
//   { name: 'Full Name', role: 'Mobile developer',
//     text: 'One sentence about what they do.',
//     photo: '/team/name.jpg' },  // optional, file in public/team/
export const team: {
  eyebrow: string;
  heading: string;
  members: { name: string; role: string; text: string; photo?: string }[];
} = {
  eyebrow: 'Team',
  heading: 'Who you work with',
  members: [],
};

export const process = {
  eyebrow: 'Process',
  heading: 'How we work',
  intro:
    'Four steps, the same every time. You always know where things stand.',
  steps: [
    {
      index: '01',
      title: 'Talk',
      text: 'A short conversation about what you need and what success looks like.',
    },
    {
      index: '02',
      title: 'Plan',
      text: 'A written proposal: scope, price, timeline, and what counts as done.',
    },
    {
      index: '03',
      title: 'Build',
      text: 'Work happens in small, visible steps, with a review at each one.',
    },
    {
      index: '04',
      title: 'Support',
      text: 'After launch we stay close: fixes, updates and honest advice.',
    },
  ],
};

export const faq = {
  eyebrow: 'FAQ',
  heading: 'Common questions',
  intro: 'Short answers to what people ask before starting a project.',
  items: [
    {
      question: 'Do you build for other businesses?',
      answer:
        'Yes. We make our own apps, and we also design and build software for clients.',
    },
    {
      question: 'How much does a project cost?',
      answer:
        'Every project is quoted after a short conversation. You get a fixed price in writing before work starts, so there are no surprises.',
    },
    {
      question: 'How long does a project take?',
      answer:
        'A simple website takes weeks; larger systems take longer. Your proposal includes a timeline with clear checkpoints.',
    },
    {
      question: 'Who owns the software?',
      answer:
        'You do. When the project is paid in full, the designs, code and content we made for you are yours.',
    },
    {
      question: 'Do you offer support after launch?',
      answer:
        'Yes. Everything we build can run on a support plan: fixes, updates and small improvements, priced separately from the build.',
    },
    {
      question: 'Where are you based?',
      answer:
        'Malawi. We work with clients anywhere over email, phone and video calls.',
    },
    {
      question: 'How do we start?',
      answer:
        'Send a message through the form below, or write to us directly. We reply within two working days.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  heading: 'Let\u2019s talk about what you want to build.',
  intro:
    'Tell us what you have in mind. We reply within two working days.',
  form: {
    firstNameLabel: 'First name',
    firstNamePlaceholder: 'First name',
    surnameLabel: 'Surname',
    surnamePlaceholder: 'Surname',
    emailLabel: 'Email',
    emailPlaceholder: 'Email',
    phoneLabel: 'Phone',
    phonePlaceholder: 'Phone',
    messageLabel: 'Message',
    messagePlaceholder: 'Message',
    consent:
      'I consent to HAUTEK using the information in this form to reply to my message.',
    submit: 'Send message',
    note: 'This form is not connected yet. Sending opens your email app instead. Add your Web3Forms access key in src/data/site.ts to change that.',
    successTitle: 'Thanks. We got your message.',
    successText: 'We reply within two working days.',
  },
};

export const footer = {
  note: 'A software startup in Malawi, building our own products and yours.',
  rights: '\u00A9 2026 HAUTEK. All rights reserved.',
};
