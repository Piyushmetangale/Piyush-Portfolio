export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-muted">
        <p>
          © {new Date().getFullYear()} Piyush Metangale. Built with React &amp;
          Tailwind CSS.
        </p>
        <p className="text-muted/70">// designed, coded & deployed with care</p>
      </div>
    </footer>
  )
}
