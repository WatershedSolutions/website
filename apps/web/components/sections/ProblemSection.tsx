'use client'

import { useEffect, useRef, useState } from 'react'

const problems = [
  {
    title: 'Fragmented knowledge',
    body: 'Climate officers know the risks but not the full landscape of solutions, what\'s proven, or who has done it before.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: 'Slow and painful procurement',
    body: 'Finding qualified vendors, drafting technical RFPs, and aligning legal, finance, and engineering can take 12–24 months before shovels hit the ground.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'High cost of getting it wrong',
    body: 'Climate adaptation projects are capital-intensive, politically visible, and hard to reverse — which increases risk aversion and delays.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    title: 'Solutions can\'t find the right city',
    body: 'Infrastructure providers waste months chasing generic leads instead of talking to cities with a clear, funded climate mandate.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
      </svg>
    ),
  },
]

export default function ProblemSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gradient-to-b from-surface-soft to-bg"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="inline-block px-4 py-1.5 bg-warm-soft border border-warm/20 rounded-pill text-warm text-xs font-medium tracking-wide mb-4">
            THE STATUS QUO
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.01em' }}>
            Cities are under pressure — but flying blind.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className={`group p-6 bg-surface-soft border border-border-subtle rounded-md transition-all duration-300 hover:border-accent/50 hover:-translate-y-1 hover:shadow-elevation-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="w-10 h-10 bg-warm-soft rounded-lg flex items-center justify-center text-warm mb-4 transition-transform duration-200 group-hover:scale-110">
                {problem.icon}
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                {problem.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {problem.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
