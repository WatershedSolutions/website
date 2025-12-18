'use client'

import { useEffect, useRef, useState, FormEvent } from 'react'

type UserType = 'city' | 'provider' | 'investor' | ''

export default function WaitlistSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Form state
  const [userType, setUserType] = useState<UserType>('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [region, setRegion] = useState('')
  const [challenge, setChallenge] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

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

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!userType) {
      newErrors.userType = 'Please select a user type'
    }

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!organization) {
      newErrors.organization = 'Organization is required'
    }

    if (!region) {
      newErrors.region = 'Please select a region'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setSubmitted(true)

    // In production, send to API:
    // await fetch('/api/waitlist', {
    //   method: 'POST',
    //   body: JSON.stringify({ userType, email, organization, region, challenge })
    // })
  }

  if (submitted) {
    return (
      <section id="waitlist" className="relative py-20 md:py-32 bg-gradient-to-b from-surface-soft to-bg">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-success-soft rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-success" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Thanks — you're on the list.
          </h2>
          <p className="text-lg text-text-secondary">
            We'll be in touch as we open up new cities, providers, and partners.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      id="waitlist"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-gradient-to-b from-surface-soft to-bg"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="inline-block px-4 py-1.5 bg-accent-soft border border-accent/20 rounded-pill text-accent text-xs font-medium tracking-wide mb-4">
            EARLY ACCESS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6" style={{ letterSpacing: '-0.01em' }}>
            Be among the first cities and providers on Watershed.
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We're onboarding a limited number of cities, regional agencies, and solution providers to co-design the platform and shape the first wave of projects.
          </p>
        </div>

        <div className={`max-w-2xl mx-auto transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User type */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-3">
                I am a... <span className="text-danger">*</span>
              </label>
              <div className="space-y-3">
                {[
                  { value: 'city', label: 'City / public agency' },
                  { value: 'provider', label: 'Solution provider / engineering firm' },
                  { value: 'investor', label: 'Investor / funder / partner' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`flex items-center gap-3 p-4 bg-bg border rounded-md cursor-pointer transition-all duration-200 ${
                      userType === option.value
                        ? 'border-accent bg-accent/5'
                        : 'border-border-strong hover:border-accent/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="userType"
                      value={option.value}
                      checked={userType === option.value}
                      onChange={(e) => setUserType(e.target.value as UserType)}
                      className="w-5 h-5 text-accent"
                    />
                    <span className="text-text-primary">{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.userType && (
                <p className="mt-2 text-sm text-danger">{errors.userType}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">
                Work email <span className="text-danger">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 bg-bg border rounded-md text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors ${
                  errors.email ? 'border-danger' : 'border-border-strong'
                }`}
                placeholder="you@organization.com"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-danger">{errors.email}</p>
              )}
            </div>

            {/* Organization */}
            <div>
              <label htmlFor="organization" className="block text-sm font-medium text-text-secondary mb-2">
                City / organization name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="organization"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className={`w-full px-4 py-3 bg-bg border rounded-md text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors ${
                  errors.organization ? 'border-danger' : 'border-border-strong'
                }`}
                placeholder="City of..."
              />
              {errors.organization && (
                <p className="mt-2 text-sm text-danger">{errors.organization}</p>
              )}
            </div>

            {/* Region */}
            <div>
              <label htmlFor="region" className="block text-sm font-medium text-text-secondary mb-2">
                Region <span className="text-danger">*</span>
              </label>
              <select
                id="region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className={`w-full px-4 py-3 bg-bg border rounded-md text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors ${
                  errors.region ? 'border-danger' : 'border-border-strong'
                }`}
              >
                <option value="">Select a region</option>
                <option value="africa">Africa</option>
                <option value="asia-pacific">Asia-Pacific</option>
                <option value="europe">Europe</option>
                <option value="latin-america">Latin America</option>
                <option value="north-america">North America</option>
                <option value="middle-east">Middle East</option>
                <option value="other">Other</option>
              </select>
              {errors.region && (
                <p className="mt-2 text-sm text-danger">{errors.region}</p>
              )}
            </div>

            {/* Challenge (optional) */}
            <div>
              <label htmlFor="challenge" className="block text-sm font-medium text-text-secondary mb-2">
                What's your top climate challenge in the next 3–5 years? <span className="text-text-muted">(optional)</span>
              </label>
              <textarea
                id="challenge"
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-bg border border-border-strong rounded-md text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                placeholder="E.g., Urban flooding during monsoon season..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-4 bg-accent text-bg rounded-pill font-semibold text-lg transition-all duration-200 hover:bg-accent-strong hover:scale-105 hover:shadow-elevation-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? 'Submitting...' : 'Request early access'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
