import { useState } from 'react'
import { Loader2, CheckCircle2, Send, Mail, Github, Linkedin } from 'lucide-react'

const fields = [
  { id: 'name', label: 'Your Name', type: 'text' },
  { id: 'email', label: 'Your Email', type: 'email' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | loading | success

  const handleSubmit = (e) => {
    e.preventDefault()
    if (status !== 'idle') return

    setStatus('loading')
    // Simulate a network request
    setTimeout(() => {
      setStatus('success')
      setTimeout(() => setStatus('idle'), 2500)
    }, 1600)
  }

  return (
    <section id="contact" className="py-24 border-t border-border">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <p className="section-label mb-3">Get in Touch</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Let's Build Something</h2>
        <p className="text-muted max-w-xl mb-12 leading-relaxed">
          Have a project in mind, an opportunity, or just want to say hi?
          Drop a message below and I'll get back to you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            {fields.map((field) => (
              <div className="relative" key={field.id}>
                <input
                  id={field.id}
                  type={field.type}
                  placeholder=" "
                  required
                  className="peer w-full bg-surface border border-border rounded-lg px-4 pt-6 pb-2 text-white outline-none transition-colors duration-300 focus:border-ice"
                />
                <label
                  htmlFor={field.id}
                  className="absolute left-4 top-4 text-muted text-base transition-all duration-200 pointer-events-none
                    peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted
                    peer-focus:top-2 peer-focus:text-xs peer-focus:text-ice
                    peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {field.label}
                </label>
              </div>
            ))}
          </div>

          <div className="relative">
            <textarea
              id="message"
              rows={5}
              placeholder=" "
              required
              className="peer w-full bg-surface border border-border rounded-lg px-4 pt-6 pb-2 text-white outline-none transition-colors duration-300 focus:border-ice resize-none"
            />
            <label
              htmlFor="message"
              className="absolute left-4 top-4 text-muted text-base transition-all duration-200 pointer-events-none
                peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted
                peer-focus:top-2 peer-focus:text-xs peer-focus:text-ice
                peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
            >
              Your Message
            </label>
          </div>

          <button
            type="submit"
            disabled={status !== 'idle'}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md font-semibold transition-all duration-300 ${
              status === 'success'
                ? 'bg-mint text-bg'
                : 'bg-ice text-bg hover:glow-ice hover:-translate-y-0.5'
            } disabled:cursor-not-allowed`}
          >
            {status === 'idle' && (
              <>
                Send Message
                <Send size={18} />
              </>
            )}
            {status === 'loading' && (
              <>
                Sending...
                <Loader2 size={18} className="animate-spin-slow" />
              </>
            )}
            {status === 'success' && (
              <>
                Message Sent
                <CheckCircle2 size={18} />
              </>
            )}
          </button>
        </form>

        {/* Direct contact links */}
        <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-border font-mono text-sm">
          <a
            href="mailto:piyush.metangale@example.com"
            className="inline-flex items-center gap-2 text-muted hover:text-ice transition-colors duration-300"
          >
            <Mail size={16} />
            piyush.metangale@example.com
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-muted hover:text-lilac transition-colors duration-300"
          >
            <Github size={16} />
            github.com/piyushmetangale
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-muted hover:text-honey transition-colors duration-300"
          >
            <Linkedin size={16} />
            linkedin.com/in/piyushmetangale
          </a>
        </div>
      </div>
    </section>
  )
}
