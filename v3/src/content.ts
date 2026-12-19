const fullName = 'Shivaji Jadhav';
const nickname = 'Grabby';
export const person = {
  name: fullName,
  nickname,
  handle: 'GRABBYGRABBY',
  jobTitle: 'Full Stack Engineer',
  intro: `I’m ${fullName}, a Full Stack Engineer based in Pune, India.`,
  about: 'I build enterprise web applications and independent full-stack products with React, Next.js, TypeScript, Python, and PostgreSQL — creator of GrabBots, GrabMails, GrabBids, and MiniDocs.',
  specialties: ['React 19', 'Next.js 16', 'TypeScript', 'Python', 'PostgreSQL', 'Cloudflare Workers'],
  email: 'shivajadhav847@gmail.com',
  call: 'mailto:shivajadhav847@gmail.com',
  coffee: 'https://github.com/GrabbyGrabby',
  resume: 'https://grabbygrabby.github.io/GrabbyGrabby/',
  peerlist: 'https://github.com/GrabbyGrabby',
  socials: [
    { label: 'GitHub', url: 'https://github.com/GrabbyGrabby' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/grx66y/' },
  ],
};

export const aliases = [person.nickname, person.handle];
export const profiles = [...person.socials.map((s) => s.url)];

export type Link = { label: string; url: string };
export type Fact = { value: string; label: string };

export const openSource = {
  headline: 'Open-source AI & full-stack tooling',
  items: [
    { repo: 'GrabBots', count: 'Apache-2.0', text: 'Cross-platform AI agent squad platform for Windows, Linux, and Android.', url: 'https://github.com/GrabbyGrabby/GrabBots' },
    { repo: 'GrabMails', count: 'Edge-serverless', text: 'Serverless email, drive, calendar, and booking suite on Cloudflare Workers.', url: 'https://github.com/GrabbyGrabby/GrabMails' },
    { repo: 'MiniDocs', count: 'Zero-upload SaaS', text: 'Private browser-based image and video compressor built with Next.js 16.', url: 'https://github.com/GrabbyGrabby/MiniDocs' },
  ],
};

export const principles = [
  { title: 'Performance first', text: 'Cut bundle sizes by 62% and redundant API calls by 45% through profiling and caching.' },
  { title: 'Security by default', text: 'RBAC, row-level security, encrypted vaults, seccomp, and Bubblewrap sandboxing.' },
  { title: 'Test what ships', text: '461 E2E tests in GrabBots, 122 Playwright tests in GrabMails, Jest & Vitest suites.' },
  { title: 'Ship across platforms', text: 'Windows, Linux, Android APK, and edge-serverless web apps from one codebase.' },
  { title: 'Accessible interfaces', text: 'WCAG 2.1 AA practices and documented Storybook component systems.' },
  { title: 'Privacy in mind', text: 'Client-side processing and local-first architecture wherever possible.' },
];
