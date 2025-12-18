export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-bg-elevated border-t border-border-subtle py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Logo & Mission */}
          <div>
            <div className="font-display text-xl font-semibold text-accent mb-3">
              Watershed
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Watershed helps cities and governments match climate risks with proven adaptation infrastructure, solutions, and partners.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-text-primary mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { href: '#hero', label: 'About' },
                { href: '#waitlist', label: 'Contact' },
                { href: '#', label: 'Privacy' },
                { href: '#', label: 'Terms' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-text-primary mb-4">
              Get in Touch
            </h4>
            <p className="text-sm text-text-secondary mb-3">
              Contact:{' '}
              <a
                href="mailto:hello@watershed.io"
                className="text-accent hover:text-accent-strong transition-colors duration-200"
              >
                hello@watershed.io
              </a>
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <a
                href="#"
                className="w-8 h-8 bg-surface-soft border border-border-subtle rounded-md flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-surface-soft border border-border-subtle rounded-md flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-all duration-200"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border-subtle">
          <p className="text-xs text-text-muted text-center">
            © {currentYear} Watershed. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
