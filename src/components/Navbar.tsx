import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/sweets';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Sweets', href: '#sweets' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 sm:h-16 bg-[#FFF8E7]/95 backdrop-blur-md border-b border-[#4B1E78]/12">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#4B1E78] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          {CONTACT_INFO.brandName}
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#26113D]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1.5 relative whitespace-nowrap shrink-0 hover:text-[#4B1E78] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#4B1E78] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-lg bg-[#4B1E78] text-[#FFF8E7] text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#361259] transition-colors duration-200 shadow-sm"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#4B1E78] hover:bg-[#4B1E78]/8 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#FFFDF7] border-b border-[#4B1E78]/15 shadow-lg px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-[#26113D] hover:bg-[#4B1E78]/6 hover:text-[#4B1E78] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center min-h-[46px] w-full rounded-lg bg-[#4B1E78] text-[#FFF8E7] text-base font-semibold hover:bg-[#361259] transition-colors"
            >
              Order Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
