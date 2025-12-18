'use client'

import { useEffect, useRef, useState } from 'react'

const steps = [
  {
    number: 1,
    title: 'Profile your climate risks',
    body: 'Capture your city\'s climate hazards, vulnerable assets, and time horizon in a structured way — with templates aligned to global resilience frameworks.',
    tooltip: 'Example: Urban heat risk in a 200k-population coastal city.',
  },
  {
    number: 2,
    title: 'Match with proven solutions & providers',
    body: 'Watershed\'s AI engine surfaces project blueprints, peer city case studies, and vetted vendors that match your context, constraints, and budget range.',
    tooltip: 'Example: Find green roof implementations in similar climates.',
  },
  {
    number: 3,
    title: 'Move faster on funding & procurement',
    body: 'Turn matches into structured briefs, RFP-ready scopes, and funding-aligned project pipelines to accelerate internal approvals.',
    tooltip: 'Example: Generate RFP templates with scope and timelines.',
  },
]

export default function PlatformSection() {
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
      id="platform"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-bg"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="inline-block px-4 py-1.5 bg-accent-soft border border-accent/20 rounded-pill text-accent text-xs font-medium tracking-wide mb-4">
            THE WATERSHED PLATFORM
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.01em' }}>
            From climate challenge to funded project pipeline.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting lines */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5">
            <div className={`h-full bg-gradient-to-r from-accent via-info to-accent transition-all duration-1000 ${isVisible ? 'w-full' : 'w-0'}`} />
          </div>

          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative group transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-accent/20 border-2 border-accent rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-200 group-hover:scale-110 group-hover:bg-accent/30">
                  <span className="font-display text-2xl font-semibold text-accent">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold mb-4 text-center">
                  {step.title}
                </h3>

                <p className="text-text-secondary leading-relaxed text-center mb-4">
                  {step.body}
                </p>

                {/* Tooltip on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-center">
                  <p className="text-sm text-accent italic">
                    {step.tooltip}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
