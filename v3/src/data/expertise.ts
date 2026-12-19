import { work } from './work.ts';

function study(id: number, name: string, detail: string) {
  const project = work.find((item) => item.id === id);
  if (!project) throw new Error(`Missing case study ${id} for ${name}`);
  return { project, name, detail };
}

export const expertise = {
  '/expertise/ai-agents': {
    heading: 'AI Agents',
    title: 'AI Agent Engineer | GrabBots | Shivaji Jadhav',
    description: 'How Shivaji Jadhav builds cross-platform AI agent squads, MCP connectors, and sandboxed execution in GrabBots.',
    lead: 'How do you let AI agents run real work across Windows, Linux, and Android safely?',
    approach: 'In GrabBots, agents run in isolated workspaces with Bubblewrap namespaces, seccomp filtering, encrypted vaults, and human-in-the-loop approvals.',
    question: 'What keeps multi-agent workflows reliable?',
    answer: 'Clear contracts, DAG orchestration across specialized subagent roles, and automated verification — GrabBots ships with 461 E2E and 42 Electron tests.',
    cases: [
      study(1, 'GrabBots', 'Cross-platform AI agent squad platform orchestrating 68 specialized subagent roles and 300+ MCP connectors.'),
      study(2, 'GrabMails', 'MCP JSON-RPC server and Workers AI Copilot secured with hashed bearer keys and 122 Playwright E2E tests.'),
    ],
  },
  '/expertise/full-stack': {
    heading: 'Full-Stack Web',
    title: 'Full-Stack Engineer | React, Next.js, TypeScript, PostgreSQL | Shivaji Jadhav',
    description: 'Shivaji Jadhav builds fast, accessible, privacy-first full-stack applications with React, Next.js, TypeScript, Python, and PostgreSQL.',
    lead: 'Fast initial loads and zero unnecessary server storage.',
    approach: 'From route-level code-splitting (62% smaller bundle in Cloud PMS) to browser-memory media compression (85% payload cut in MiniDocs), performance is built in from day one.',
    question: 'How do you keep apps fast and maintainable?',
    answer: 'Profile before optimizing, cache smartly with TanStack Query, type everything in TypeScript, and back critical flows with Playwright and Jest tests.',
    cases: [
      study(3, 'GrabBids', 'Product ranking and discovery platform built with TypeScript, Next.js, React, and PostgreSQL.'),
      study(4, 'MiniDocs', 'Browser-memory image and video optimizer achieving up to 85% reduction with zero server-side file storage.'),
    ],
  },
};

export const topics = Object.entries(expertise).map(([path, topic]) => ({
  ...topic, path: path as keyof typeof expertise,
}));
export type Topic = (typeof topics)[number];
export const topicFor = (path: string) => topics.find((topic) => topic.path === path);
