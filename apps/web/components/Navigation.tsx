'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#problem', label: 'Problem' },
  { href: '#platform', label: 'Platform' },
  { href: '#cities', label: 'For Cities' },
  { href: '#product', label: 'Product' },
  { href: '#flow', label: 'How It Works' },
  { href: '#waitlist', label: 'Early Access' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Simple scrollspy
      const sections = navLinks.map(link => link.href.replace('#', ''))
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-bg-elevated/80 backdrop-blur-md shadow-elevation-1'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <span className="font-display text-xl font-semibold text-accent">
            Watershed
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-200 relative ${
                activeSection === link.href.replace('#', '')
                  ? 'text-text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {link.label}
              {activeSection === link.href.replace('#', '') && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full" />
              )}
            </a>
          ))}
        </div>

        <a
          href="#waitlist"
          className="px-5 py-2.5 bg-accent text-bg rounded-pill font-medium text-sm transition-all duration-200 hover:bg-accent-strong hover:scale-105 hover:shadow-elevation-1"
        >
          Join Early Access
        </a>
      </div>
    </nav>
  )
}
