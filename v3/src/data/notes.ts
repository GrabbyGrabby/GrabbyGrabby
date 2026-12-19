import { work } from './work.ts';

const project = (id: number) => {
  const item = work.find((w) => w.id === id);
  if (!item) throw new Error(`Missing project for article: ${id}`);
  return item;
};

const grabbotsNote = {
  path: '/notes/grabbots-architecture',
  title: 'GrabBots Architecture | Shivaji Jadhav',
  heading: 'Building a sandboxed AI agent squad platform',
  description: 'How GrabBots combines a Cloudflare Workers + D1 control plane, encrypted WebSocket relays, and Bubblewrap/seccomp isolation across Windows, Linux, and Android.',
  date: '2026-12-19',
  intro: 'GrabBots runs local-first AI agent squads across desktop and mobile with strict isolation and encrypted remote pairing.',
  setup: 'Each agent executes inside an isolated workspace with credential brokering, encrypted vaults, and explicit human-in-the-loop approvals.',
  caption: 'GrabBots · Architecture snapshot',
  columns: ['Layer', 'Technology', 'Guarantee'],
  rows: [
    ['Control Plane', 'Cloudflare Workers + D1', 'Edge-distributed state'],
    ['Relay', 'Noise P-256 / AES-GCM + HPKE', 'End-to-end encrypted pairing'],
    ['Sandbox', 'Bubblewrap + seccomp', 'Isolated execution & allowlists'],
  ],
  sections: [
    {
      heading: 'Verification',
      text: ['GrabBots ships with 461 E2E tests and 42 Electron tests covering runtime safety, pairing, and cross-platform builds.'],
    },
  ],
  sources: [{ label: 'GrabBots Repository', url: 'https://github.com/GrabbyGrabby/GrabBots' }],
} as const;

export const notes = [
  { ...grabbotsNote, project: project(1), name: 'GrabBots', label: 'GrabBots architecture', topic: '/expertise/ai-agents', more: 'More AI agent work' },
] as const;

export type Note = (typeof notes)[number];
export const notePages = Object.fromEntries(notes.map((note) => [note.path, note])) as Record<Note['path'], Note>;
export const noteFor = (path: string) => notes.find((note) => note.path === path);
