import { useState } from 'react'
import { GitCommit, Briefcase, GraduationCap, ChevronDown } from 'lucide-react'

const timeline = [
  {
    type: 'work',
    hash: 'a3f9c1e',
    branch: 'main',
    title: 'Junior Django Developer',
    org: 'Anishree Technology',
    date: 'Current',
    summary: 'feat: joined the team as a Junior Django Developer',
    details: [
      'Built and maintained backend features using Python & Django, exposing clean REST APIs for client applications.',
      'Designed and optimized PostgreSQL / MySQL database schemas for product modules.',
      'Collaborated with designers and front-end developers, translating Figma mockups into responsive HTML, CSS, Bootstrap and React components.',
      'Tracked tasks and sprints in Jira and managed version control workflows through GitHub.',
    ],
  },
  {
    type: 'education',
    hash: '7c2d8b4',
    branch: 'education',
    title: 'B.Tech in Information Technology',
    org: 'Engineering College',
    date: 'Graduated',
    summary: 'feat: completed B.Tech in Information Technology',
    details: [
      'Coursework covered Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks and Software Engineering.',
      'Final-year research project focused on AI-based applications, exploring practical machine learning models and their integration into web platforms.',
      'Built multiple academic projects combining Python back ends with simple front-end interfaces.',
    ],
  },
  {
    type: 'education',
    hash: '1e6f0a2',
    branch: 'education',
    title: 'Diploma in Computer Science Engineering',
    org: 'Polytechnic Institute',
    date: 'Completed',
    summary: 'feat: completed Diploma in Computer Science Engineering',
    details: [
      'Built a strong foundation in programming fundamentals with C, Java and core CS concepts.',
      'Introduced to web development basics with HTML, CSS and JavaScript.',
      'Developed early interest in full-stack development through small academic projects.',
    ],
  },
]

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="experience" className="py-24 border-t border-border">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <p className="section-label mb-3">Journey</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Experience &amp; Education</h2>
        <p className="text-muted max-w-2xl mb-12 leading-relaxed">
          A quick log of where I've worked and studied &mdash; click any
          commit to expand the details.
        </p>

        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />

          <ul className="space-y-4">
            {timeline.map((item, index) => {
              const isOpen = openIndex === index
              const Icon = item.type === 'work' ? Briefcase : GraduationCap

              return (
                <li key={item.hash} className="relative pl-12">
                  {/* commit dot */}
                  <span
                    className={`absolute left-0 top-1.5 flex items-center justify-center w-8 h-8 rounded-full border-2 bg-bg transition-colors duration-300 ${
                      isOpen ? 'border-ice text-ice' : 'border-border text-muted'
                    }`}
                  >
                    <GitCommit size={14} />
                  </span>

                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className={`w-full text-left rounded-xl border bg-surface px-5 py-4 transition-all duration-300 ${
                      isOpen
                        ? 'border-ice/40 shadow-[0_0_30px_-10px_rgba(92,225,230,0.4)]'
                        : 'border-border hover:border-ice/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-ice">#{item.hash}</span>
                        <span className="px-2 py-0.5 rounded-full border border-border text-muted">
                          {item.branch}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-muted">{item.date}</span>
                    </div>

                    <div className="flex items-center gap-3 mt-3">
                      <Icon size={18} className="text-lilac shrink-0" />
                      <div>
                        <h3 className="font-semibold text-white leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted">{item.org}</p>
                      </div>
                      <ChevronDown
                        size={18}
                        className={`ml-auto text-muted transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-ice' : ''
                        }`}
                      />
                    </div>

                    <p className="font-mono text-xs text-muted mt-3">
                      <span className="text-mint">$</span> {item.summary}
                    </p>

                    {/* Expandable details */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="border-t border-border pt-4">
                        <ul className="space-y-2">
                          {item.details.map((line, i) => (
                            <li
                              key={i}
                              className="flex gap-2 text-sm text-muted leading-relaxed"
                            >
                              <span className="text-mint font-mono">+</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
