import { ArrowUpRight, Github, Sun, Sofa, Mountain } from 'lucide-react'

const tags = ['Django', 'Python', 'Bootstrap', 'PostgreSQL', 'JavaScript']

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="section-label mb-3">Selected Work</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Featured Project</h2>
        <p className="text-muted max-w-2xl mb-12 leading-relaxed">
          A look at one of the products I've built &mdash; hover over the
          card to explore it.
        </p>

        <div className="group relative h-[28rem] md:h-[32rem] rounded-2xl overflow-hidden border border-border">
          {/* Background "sunset" scene */}
          <div className="absolute inset-0 bg-gradient-to-b from-amber-300 via-orange-500 to-indigo-900 transition-transform duration-[1200ms] ease-out group-hover:scale-110" />

          {/* Sun */}
          <div className="absolute top-12 right-16 w-24 h-24 rounded-full bg-amber-200 blur-sm opacity-90 transition-transform duration-700 group-hover:translate-y-4" />

          {/* Mountain / villa silhouette */}
          <svg
            className="absolute bottom-0 left-0 w-full h-2/3 text-bg/90 transition-transform duration-700 group-hover:translate-y-2"
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0 200 L120 110 L220 190 L340 70 L460 190 L600 100 L800 210 L800 300 L0 300 Z" />
            <rect x="540" y="170" width="180" height="90" rx="6" />
            <rect x="560" y="150" width="60" height="30" rx="4" />
          </svg>

          {/* Dark overlay gradient (always present for legibility, intensifies on hover) */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
          <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/70 transition-colors duration-500" />

          {/* Default (non-hover) label */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 transition-opacity duration-500 group-hover:opacity-0">
            <span className="font-mono text-xs text-honey/90 mb-2">villa.dev</span>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white">VILLA</h3>
            <p className="text-muted mt-2">Luxury villa rental showcase website</p>
          </div>

          {/* Hover reveal content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="font-mono text-xs text-honey mb-2 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-75">
              villa.dev &mdash; project
            </span>

            <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-4 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-100">
              VILLA
            </h3>

            <div className="space-y-3 mb-6 max-w-lg">
              <p className="flex items-start gap-3 text-white/90 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-150">
                <Sun size={20} className="text-honey shrink-0 mt-0.5" />
                Experience serenity with breathtaking sunset views from every
                room.
              </p>
              <p className="flex items-start gap-3 text-white/90 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-[225ms]">
                <Sofa size={20} className="text-ice shrink-0 mt-0.5" />
                Modern amenities paired with rustic charm for a one-of-a-kind
                stay.
              </p>
              <p className="flex items-start gap-3 text-white/90 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-300">
                <Mountain size={20} className="text-mint shrink-0 mt-0.5" />
                Immersive landing page built to showcase the property's story
                and surroundings.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-6 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-[375ms]">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1 rounded-full border border-white/20 text-white/80 bg-black/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-[450ms]">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ice text-bg font-semibold text-sm hover:glow-ice transition-all duration-300"
              >
                Live Demo
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/30 text-white font-semibold text-sm hover:border-lilac/60 hover:text-lilac transition-all duration-300"
              >
                <Github size={16} />
                Source
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
