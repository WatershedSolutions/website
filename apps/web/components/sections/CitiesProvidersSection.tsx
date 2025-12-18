'use client'

import { useEffect, useRef, useState } from 'react'

const citiesContent = {
  eyebrow: 'FOR CITIES & PUBLIC AGENCIES',
  title: 'A climate adaptation copilot for your infrastructure pipeline.',
  features: [
    'Structured climate challenge profiling, aligned to adaptation standards.',
    'Discovery of proven adaptation projects from peer cities worldwide.',
    'Vendor matching across engineering firms, tech providers, and operators.',
    'Funding and grant signal integration (where available).',
    'RFP scaffolds and scope templates for faster procurement.',
  ],
  useCases: [
    {
      title: 'Urban heat & drought',
      description: 'Identify combinations of green infrastructure, water reuse, and shading solutions tested in similar climates.',
    },
    {
      title: 'Flooding & stormwater',
      description: 'Compare nature-based solutions and grey infrastructure, side-by-side with capex/opex ranges and maintenance demands.',
    },
    {
      title: 'Coastal & riverine risk',
      description: 'Explore case studies of surge barriers, levees, wetlands, and managed retreat policies across different jurisdictions.',
    },
  ],
}

const providersContent = {
  eyebrow: 'FOR SOLUTION PROVIDERS',
  title: 'Meet cities that are actively planning and funding climate projects.',
  features: [
    'Access to cities with clear climate challenges and mandates.',
    'Structured briefs instead of cold, generic RFPs.',
    'Visibility alongside complementary solution partners, not just competitors.',
    'Insight into funding windows and timing to prioritize your pipeline.',
  ],
  useCases: [
    {
      title: 'Signal-based discovery',
      description: 'See when a city\'s climate challenge, planning cycle, and funding signals align with your deployment sweet spot.',
    },
    {
      title: 'Smarter qualification',
      description: 'Focus BD resources on cities that actually match your technical and commercial profile.',
    },
  ],
}

export default function CitiesProvidersSection() {
  const [activeTab, setActiveTab] = useState<'cities' | 'providers'>('cities')
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const content = activeTab === 'cities' ? citiesContent : providersContent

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
      id="cities"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gradient-to-b from-bg to-surface-soft"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Toggle */}
        <div className={`flex justify-center mb-16 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="relative inline-flex bg-surface-soft border border-border-subtle rounded-pill p-1">
            {/* Sliding pill */}
            <div
              className={`absolute top-1 bottom-1 bg-accent rounded-pill transition-all duration-200 ease-smooth ${
                activeTab === 'cities' ? 'left-1 right-1/2 mr-0.5' : 'left-1/2 right-1 ml-0.5'
              }`}
            />

            <button
              onClick={() => setActiveTab('cities')}
              className={`relative z-10 px-6 py-2.5 rounded-pill text-sm font-medium transition-colors duration-200 ${
                activeTab === 'cities' ? 'text-bg' : 'text-text-secondary'
              }`}
            >
              Cities & Public Agencies
            </button>
            <button
              onClick={() => setActiveTab('providers')}
              className={`relative z-10 px-6 py-2.5 rounded-pill text-sm font-medium transition-colors duration-200 ${
                activeTab === 'providers' ? 'text-bg' : 'text-text-secondary'
              }`}
            >
              Solution Providers
            </button>
          </div>
        </div>

        {/* Content */}
        <div className={`transition-all duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 bg-accent-soft border border-accent/20 rounded-pill text-accent text-xs font-medium tracking-wide mb-4">
              {content.eyebrow}
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6 max-w-4xl mx-auto" style={{ letterSpacing: '-0.01em' }}>
              {content.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Features */}
            <div>
              <h3 className="font-display text-xl font-semibold mb-6">Key Features</h3>
              <ul className="space-y-4">
                {content.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Use cases */}
            <div>
              <h3 className="font-display text-xl font-semibold mb-6">Use Cases</h3>
              <div className="space-y-4">
                {content.useCases.map((useCase, index) => (
                  <div
                    key={index}
                    className="p-5 bg-bg-elevated border border-border-subtle rounded-md hover:border-accent/30 transition-colors duration-200"
                  >
                    <h4 className="font-display font-semibold mb-2 text-accent">
                      {useCase.title}
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
