'use client'

import { useEffect, useRef, useState } from 'react'

const placeholderLogos = [
  'City Partner',
  'Climate Lab',
  'University',
  'Research Institute',
  'Infrastructure Firm',
  'Tech Partner',
]

export default function PartnersSection() {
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
      id="partners"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-bg"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="inline-block px-4 py-1.5 bg-accent-soft border border-accent/20 rounded-pill text-accent text-xs font-medium tracking-wide mb-4">
            BUILT WITH PRACTITIONERS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.01em' }}>
            Designed with city teams, infrastructure providers, and climate researchers.
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Watershed is developed in close collaboration with climate adaptation experts, infrastructure operators, and public-sector innovation teams across multiple regions.
          </p>
        </div>

        {/* Partner logos */}
        <div className={`grid grid-cols-2 md:grid-cols-3 gap-6 mb-16 transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          {placeholderLogos.map((logo, index) => (
            <div
              key={index}
              className="group p-8 bg-surface-soft border border-border-subtle rounded-md flex items-center justify-center transition-all duration-200 hover:border-accent/30 grayscale hover:grayscale-0"
            >
              <span className="text-text-muted group-hover:text-text-secondary text-sm font-medium text-center">
                {logo}
              </span>
            </div>
          ))}
        </div>

        {/* Quote card */}
        <div className={`max-w-3xl mx-auto transition-all duration-500 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="relative p-8 md:p-10 bg-gradient-to-br from-surface-soft to-bg-elevated border border-border-subtle rounded-lg">
            <svg className="absolute top-6 left-6 w-12 h-12 text-accent/20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="relative z-10 mb-6">
              <p className="text-xl md:text-2xl font-display leading-relaxed text-text-primary mb-6">
                "We struggle to keep track of who's doing what globally. Watershed could save us months of research on every major project."
              </p>
              <footer className="text-text-secondary">
                <cite className="not-italic">
                  — Head of Climate Resilience, mid-sized European city <span className="text-text-muted">(name withheld)</span>
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
