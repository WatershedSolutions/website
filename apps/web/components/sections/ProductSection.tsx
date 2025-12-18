'use client'

import { useEffect, useRef, useState } from 'react'

const tabs = [
  {
    id: 'profile',
    label: 'City Profile',
    description: 'Summarize hazards, assets, and vulnerabilities in one structured, shareable view.',
  },
  {
    id: 'matches',
    label: 'Solution Matches',
    description: 'Browse adaptation playbooks, case studies, and vendors ranked by fit to your context.',
  },
  {
    id: 'pipeline',
    label: 'Project Pipeline',
    description: 'Convert ideas into a prioritized list of projects with indicative budgets and timelines.',
  },
]

export default function ProductSection() {
  const [activeTab, setActiveTab] = useState('profile')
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
      id="product"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-bg"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="inline-block px-4 py-1.5 bg-info-soft border border-info/20 rounded-pill text-info text-xs font-medium tracking-wide mb-4">
            PRODUCT PREVIEW
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.01em' }}>
            A single view of your climate challenges, options, and partners.
          </h2>
        </div>

        {/* Tabs */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-accent text-bg'
                  : 'bg-surface-soft text-text-secondary border border-border-subtle hover:border-accent/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className={`transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} delay-300`}>
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`${activeTab === tab.id ? 'block' : 'hidden'}`}
            >
              <p className="text-center text-text-secondary mb-8 max-w-2xl mx-auto">
                {tab.description}
              </p>

              {/* Device mockup placeholder */}
              <div className="relative max-w-5xl mx-auto">
                <div className="relative rounded-lg overflow-hidden shadow-elevation-2 border border-border-subtle bg-gradient-to-br from-surface-soft via-bg-elevated to-bg">
                  <div className="aspect-[16/10] flex items-center justify-center p-12">
                    <div className="text-center max-w-md">
                      <div className="w-20 h-20 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                        </svg>
                      </div>
                      <h4 className="font-display text-xl font-semibold mb-3">
                        {tab.label} Interface
                      </h4>
                      <p className="text-sm text-text-muted">
                        Product screenshot placeholder
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center text-xs text-text-muted mt-6">
                Not final UI. Subject to change.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
