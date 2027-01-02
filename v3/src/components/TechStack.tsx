import icons from '../data/tech-icons.json';

type TechItem = { name: string; key: keyof typeof icons; color: string };

const STACK: TechItem[] = [
  { name: 'React 19', key: 'react', color: '#087ea4' },
  { name: 'Next.js 16', key: 'nextdotjs', color: '#0d0d12' },
  { name: 'TypeScript', key: 'typescript', color: '#3178c6' },
  { name: 'JavaScript', key: 'javascript', color: '#c89e00' },
  { name: 'Node.js', key: 'nodedotjs', color: '#3c873a' },
  { name: 'Hono', key: 'hono', color: '#e36002' },
  { name: 'Cloudflare', key: 'cloudflare', color: '#f38020' },
  { name: 'PostgreSQL', key: 'postgresql', color: '#336791' },
  { name: 'SQLite', key: 'sqlite', color: '#003b57' },
  { name: 'Drizzle', key: 'drizzle', color: '#6b9d0c' },
  { name: 'Supabase', key: 'supabase', color: '#1f9d63' },
  { name: 'Redis', key: 'redis', color: '#dc382d' },
  { name: 'Tailwind CSS', key: 'tailwindcss', color: '#06b6d4' },
  { name: 'Vite', key: 'vite', color: '#646cff' },
  { name: 'Docker', key: 'docker', color: '#2496ed' },
  { name: 'Git', key: 'git', color: '#f05032' },
  { name: 'Python', key: 'python', color: '#3776ab' },
];

export function TechStack() {
  return (
    <ul className="tech-grid" aria-label="Tech stack">
      {STACK.map((item) => (
        <li key={item.name}>
          <button
            type="button"
            className="tech-tile"
            aria-label={item.name}
            style={{ ['--brand' as string]: item.color }}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path d={icons[item.key]} />
            </svg>
            <span className="tech-tip">{item.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
