'use client'

import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient with subtle animated orbs */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg to-surface-soft">
        <div className="absolute top-0 left-[20%] w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-[20%] w-96 h-96 bg-warm/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-12 items-center">
        {/* Left column - Content */}
        <div className={`md:col-span-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="inline-block px-4 py-1.5 bg-accent-soft border border-accent/20 rounded-pill text-accent text-xs font-medium tracking-wide mb-6">
            FOR CITIES FACING CLIMATE RISK
          </div>

          <h1 className="font-display text-5xl md:text-6xl font-semibold leading-tight mb-6 text-balance" style={{ letterSpacing: '-0.01em' }}>
            Turn climate risk into a roadmap for resilient infrastructure.
          </h1>

          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8 max-w-2xl">
            Watershed is an AI-powered marketplace that matches your city's climate challenges with proven adaptation projects, vetted solution providers, and real data from peer cities — before you issue the RFP.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <a
              href="#waitlist"
              className="px-6 py-3.5 bg-accent text-bg rounded-pill font-medium transition-all duration-200 hover:bg-accent-strong hover:scale-105 hover:shadow-elevation-1 text-center"
            >
              Join the early access
            </a>
            <button className="px-6 py-3.5 bg-transparent border border-border-strong text-text-primary rounded-pill font-medium transition-all duration-200 hover:border-accent hover:bg-accent/10">
              Download 1-page overview
            </button>
          </div>

          <p className="text-sm text-text-muted mb-4">
            For climate teams in cities, regions, and national agencies.
          </p>

          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Built with climate adaptation experts, infrastructure providers, and city leaders.</span>
          </div>
        </div>

        {/* Right column - Video placeholder */}
        <div className={`md:col-span-2 transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="relative rounded-lg overflow-hidden shadow-elevation-2 border border-border-subtle">
            {/* Video placeholder with gradient */}
            <div className="aspect-[4/3] bg-gradient-to-br from-surface-soft via-bg-elevated to-bg relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  <p className="text-sm text-text-muted">Climate resilience infrastructure video</p>
                </div>
              </div>
              {/* Overlay gradient for future video */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
