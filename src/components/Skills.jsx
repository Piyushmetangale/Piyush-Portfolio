import {
  Code2,
  Server,
  Braces,
  Atom,
  LayoutTemplate,
  PaintBucket,
  Database,
  Figma,
  Github,
  Trello,
} from 'lucide-react'

// Each accent maps to a literal, fully-spelled Tailwind class string so the
// JIT compiler can detect and generate it (dynamic interpolation won't work).
const accents = {
  ice: {
    icon: 'text-ice',
    ring: 'group-hover:border-ice/50 group-hover:shadow-[0_0_30px_-6px_rgba(92,225,230,0.45)]',
  },
  lilac: {
    icon: 'text-lilac',
    ring: 'group-hover:border-lilac/50 group-hover:shadow-[0_0_30px_-6px_rgba(185,142,255,0.45)]',
  },
  honey: {
    icon: 'text-honey',
    ring: 'group-hover:border-honey/50 group-hover:shadow-[0_0_30px_-6px_rgba(255,199,92,0.45)]',
  },
  mint: {
    icon: 'text-mint',
    ring: 'group-hover:border-mint/50 group-hover:shadow-[0_0_30px_-6px_rgba(126,232,160,0.45)]',
  },
}

const skills = [
  { name: 'Python', icon: Code2, accent: 'mint' },
  { name: 'Django', icon: Server, accent: 'mint' },
  { name: 'JavaScript', icon: Braces, accent: 'honey' },
  { name: 'React.js', icon: Atom, accent: 'ice' },
  { name: 'HTML & CSS', icon: LayoutTemplate, accent: 'lilac' },
  { name: 'Bootstrap', icon: PaintBucket, accent: 'lilac' },
  { name: 'PostgreSQL', icon: Database, accent: 'ice' },
  { name: 'MySQL', icon: Database, accent: 'ice' },
  { name: 'Figma', icon: Figma, accent: 'lilac' },
  { name: 'GitHub', icon: Github, accent: 'honey' },
  { name: 'Jira', icon: Trello, accent: 'honey' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="section-label mb-3">toolbox</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Skills &amp; Tools</h2>
        <p className="text-muted max-w-2xl mb-12 leading-relaxed">
          The languages, frameworks and tools I reach for when I'm building
          backend logic, designing interfaces, or shipping a full product end
          to end.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
          {skills.map(({ name, icon: Icon, accent }) => (
            <div
              key={name}
              className={`group flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-border bg-surface transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 cursor-default ${accents[accent].ring}`}
            >
              <Icon
                size={32}
                className={`transition-transform duration-300 group-hover:scale-110 ${accents[accent].icon}`}
              />
              <span className="font-mono text-sm text-muted group-hover:text-white transition-colors duration-300">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
