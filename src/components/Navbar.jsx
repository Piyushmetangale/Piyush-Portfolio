import { useEffect, useState } from 'react'
import { Menu, X, Terminal } from 'lucide-react'

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg/80 backdrop-blur-md border-b border-border'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 font-mono text-sm md:text-base">
          <Terminal size={18} className="text-ice" />
          <span className="text-white">piyush</span>
          <span className="text-ice">.</span>
          <span className="text-muted">dev</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm">
          {links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted hover:text-ice transition-colors duration-200"
              >
                <span className="text-ice/60 mr-1">{}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center font-mono text-sm px-4 py-2 rounded-md border border-ice/40 text-ice hover:bg-ice/10 hover:glow-ice transition-all duration-300"
        >
          let's talk
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-64' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-4 px-6 pb-6 font-mono text-sm bg-bg/95 border-b border-border">
          {links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-muted hover:text-ice transition-colors duration-200"
              >
                <span className="text-ice/60 mr-1">0{i + 1}.</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
