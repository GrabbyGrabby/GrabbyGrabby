import raw from './projects.json' with { type: 'json' };
import { descriptions } from './search-descriptions.ts';

export type Group = 'client' | 'ai' | 'tools' | 'play';
export const GROUPS: { id: Group; label: string; blurb: string }[] = [
  { id: 'ai', label: 'AI products', blurb: 'Agents, serverless AI platforms, and MCP-native tooling.' },
  { id: 'tools', label: 'Full-stack products', blurb: 'Fast, privacy-first web applications built with React, Next.js, TypeScript, and PostgreSQL.' },
  { id: 'client', label: 'Client work', blurb: 'Enterprise multi-tenant ERP and production engineering.' },
  { id: 'play', label: 'Apps & experiments', blurb: 'Tools and products shipped to real users.' },
];

export type Fact = { value: string; label: string };
export type Work = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
  role: string;
  status: string;
  link?: string;
  skills: string[];
  did: string[];
  domains: string[];
  group: Group;
  color: string;
  diagram?: string;
  facts?: Fact[];
  featured?: boolean;
  shown?: boolean;
};

const FEATURED = [1, 2, 3, 4];
const INDEX = [1, 2, 3, 4];
const SLUG: Record<number, string> = { 1: 'grabbots', 2: 'grabmails', 3: 'grabbids', 4: 'minidocs' };
const COLOR: Record<number, string> = { 1: '#ff5a1f', 2: '#2bb8ff', 3: '#c6ff2e', 4: '#7c5cff' };
const FACTS: Record<number, Fact[]> = {
  1: [{ value: '68', label: 'subagent roles' }, { value: '461', label: 'E2E tests' }],
  2: [{ value: '122', label: 'Playwright E2E tests' }, { value: '5', label: 'edge microservices' }],
  3: [{ value: 'Live', label: 'grab-bids.vercel.app' }, { value: 'TS', label: 'TypeScript stack' }],
  4: [{ value: '85%', label: 'payload reduction' }, { value: '0', label: 'server file storage' }],
};
const AI = ['AI Agents', 'AI Apps'];
const TOOLS = ['Developer Tools', 'Full-Stack'];
const palette = ['#ff5a1f', '#2bb8ff', '#c6ff2e', '#7c5cff'];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 6).join('-');
const groupOf = (p: (typeof raw)[number]): Group =>
  p.confidential ? 'client' : p.domains.some((d) => AI.includes(d)) ? 'ai' : p.domains.some((d) => TOOLS.includes(d)) ? 'tools' : 'play';

export const work: Work[] = raw.map((p, i) => {
  const paragraphs = p.description.split(/\n\n+/);
  return {
    id: p.id, slug: SLUG[p.id] ?? slugify(p.title), title: p.title, summary: paragraphs[0], paragraphs: paragraphs.slice(1),
    role: p.role, status: p.status, link: p.link || undefined, skills: p.skills, did: p.what_i_did, domains: p.domains,
    group: groupOf(p), color: COLOR[p.id] ?? palette[i % palette.length], facts: FACTS[p.id],
    featured: FEATURED.includes(p.id), shown: INDEX.includes(p.id),
  };
});
export const featuredWork: Work[] = FEATURED.map((id) => work.find((w) => w.id === id)!);
export const shownWork: Work[] = INDEX.map((id) => work.find((w) => w.id === id)!);
export const bySlug = (slug: string) => work.find((w) => w.slug === slug);
export const linkLabel = (url: string) => (/github\.com/.test(url) ? 'Code' : /youtu/.test(url) ? 'Watch' : 'Open');

export const examples = [
  { id: 1, product: 'GrabBots', label: 'AI agent squad platform', text: 'Cross-platform AI agent platform for Windows, Linux, and Android with 68 subagent roles and 300+ MCP connectors.' },
  { id: 2, product: 'GrabMails', label: 'edge-serverless suite', text: 'Email, drive, calendar, booking, and contacts on Cloudflare Workers with MCP and Workers AI Copilot.' },
  { id: 3, product: 'GrabBids', label: 'product ranking', text: 'Product ranking and discovery platform built with TypeScript.' },
  { id: 4, product: 'MiniDocs', label: 'private media SaaS', text: 'Browser-memory media compressor achieving up to 85% reduction with zero server storage.' },
].map((example) => ({ ...example, project: work.find((w) => w.id === example.id)! }));

export const searchSummary = (w: Work) => descriptions[w.id] ?? examples.find((item) => item.id === w.id)?.text ?? w.summary;
