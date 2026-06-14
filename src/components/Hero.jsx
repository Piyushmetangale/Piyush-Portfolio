import { useEffect, useState } from 'react'
import { ArrowRight, Mail, ChevronDown } from 'lucide-react'

const ROLES = ['Python Django Developer', 'React.js Enthusiast', 'Problem Solver']

function useTypewriter(words, { typingSpeed = 70, deletingSpeed = 35, pause = 1400 } = {}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingSpeed)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => (i + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-grid-pattern bg-[size:48px_48px]"
    >
      {/* Ambient glow accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-ice/10 rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-lilac/10 rounded-full blur-3xl animate-float" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: intro text */}
        <div>
          <p className="section-label mb-4 animate-fade-in-up">// welcome to my portfolio</p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up">
            Hi, I'm <span className="text-gradient">Piyush.</span>
          </h1>

          <div className="font-mono text-lg sm:text-xl md:text-2xl text-muted mb-8 h-8 animate-fade-in-up">
            <span className="text-white">{'>'} </span>
            <span className="text-ice">{typed}</span>
            <span className="cursor-blink text-ice">_</span>
          </div>

          <p className="text-muted max-w-md mb-10 leading-relaxed animate-fade-in-up">
            A Junior Django Developer who loves turning clean code and clean
            design into products people enjoy using &mdash; backend logic on
            one side, pixel-perfect interfaces on the other.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-ice text-bg font-semibold hover:glow-ice hover:-translate-y-0.5 transition-all duration-300"
            >
              View My Work
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border text-white font-semibold hover:border-lilac/60 hover:text-lilac hover:-translate-y-0.5 transition-all duration-300"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>
        </div>

        {/* Right: code editor mockup */}
        <div className="relative animate-fade-in-up">
          <div className="rounded-xl border border-border bg-surface shadow-2xl shadow-black/40 overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-bg-secondary">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-honey/70" />
              <span className="w-3 h-3 rounded-full bg-mint/70" />
              <span className="ml-3 text-xs text-muted font-mono">about_me.py</span>
            </div>

            {/* Code body */}
            <div className="p-6 font-mono text-[13px] sm:text-sm leading-7 overflow-x-auto">
              <p>
                <span className="text-lilac">class</span>{' '}
                <span className="text-honey">Developer</span>:
              </p>
              <p className="pl-4">
                <span className="text-ice">def</span>{' '}
                <span className="text-mint">__init__</span>
                <span className="text-white">(self):</span>
              </p>
              <p className="pl-8">
                self.name = <span className="text-honey">"Piyush Metangale"</span>
              </p>
              <p className="pl-8">
                self.role = <span className="text-honey">"{typed}</span>
                <span className="cursor-blink text-honey">|</span>
                <span className="text-honey">"</span>
              </p>
              <p className="pl-8">
                self.stack = [<span className="text-ice">"Python"</span>,{' '}
                <span className="text-ice">"Django"</span>,{' '}
                <span className="text-ice">"React"</span>]
              </p>
              <p className="pl-8">
                self.status = <span className="text-honey">"Open to opportunities"</span>
              </p>
              <p className="pl-4 mt-2 text-muted"># building things that solve real problems</p>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-border shadow-lg animate-float">
            <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
            <span className="text-xs font-mono text-muted">Anishree Technology</span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#skills"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-ice transition-colors duration-300 animate-float"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}
