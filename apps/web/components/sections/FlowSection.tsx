'use client'

import { useEffect, useRef, useState } from 'react'

const steps = [
  {
    title: 'Onboarding call',
    description: 'We work with your climate and infrastructure teams to structure your top climate challenges and constraints.',
    timeline: '1–2 weeks',
  },
  {
    title: 'Discovery & matching',
    description: 'Watershed surfaces comparable projects, solution archetypes, and providers tailored to your risk, timeframe, and governance context.',
    timeline: '2–3 weeks',
  },
  {
    title: 'Shortlist & internal alignment',
    description: 'We help you translate matches into concrete options your finance, legal, and engineering teams can evaluate.',
    timeline: '3–4 weeks',
  },
  {
    title: 'Pilot & scale',
    description: 'Move from pilots to repeatable, fundable project pipelines that are easier to justify and replicate.',
    timeline: 'Ongoing',
  },
]

export default function FlowSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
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

  useEffect(() => {
    if (!isVisible) return

    const handleScroll = () => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const sectionHeight = rect.height
      const scrollProgress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / sectionHeight))
      const step = Math.floor(scrollProgress * steps.length)
      setActiveStep(Math.min(step, steps.length - 1))
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [isVisible])

  return (
    <section
      id="flow"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gradient-to-b from-surface-soft to-bg"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="inline-block px-4 py-1.5 bg-accent-soft border border-accent/20 rounded-pill text-accent text-xs font-medium tracking-wide mb-4">
            HOW IT WORKS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.01em' }}>
            From first conversation to pilot projects.
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border-strong">
            <div
              className="w-full bg-gradient-to-b from-accent to-info transition-all duration-300"
              style={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative pl-20 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Step number circle */}
                <div
                  className={`absolute left-0 w-16 h-16 rounded-full border-2 flex items-center justify-center font-display text-xl font-semibold transition-all duration-300 ${
                    index <= activeStep
                      ? 'bg-accent border-accent text-bg shadow-elevation-1 scale-110'
                      : 'bg-bg-elevated border-border-strong text-text-muted'
                  }`}
                >
                  {index + 1}
                </div>

                {/* Content */}
                <div
                  className={`p-6 rounded-md border transition-all duration-300 ${
                    index <= activeStep
                      ? 'bg-surface-soft border-accent/30'
                      : 'bg-bg-elevated border-border-subtle'
                  }`}
                >
                  <h3 className="font-display text-xl font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Typical timeline: {step.timeline}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
