import { Phone, MessageCircle, Facebook, MapPin } from 'lucide-react';
import { CONTACT_INFO, buildGeneralWhatsAppUrl } from '../data/sweets';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#361259] text-[#FFF8E7] border-t border-[#FFD60A]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#FFF8E7]">
              {CONTACT_INFO.brandName}
            </p>
            <p className="font-display italic text-lg text-[#FFD60A] mt-1">
              {CONTACT_INFO.tagline}
            </p>
            <p className="mt-3 text-sm text-[#FFF8E7]/78 leading-relaxed max-w-sm">
              Handcrafted Revari, crisp Gajak, and Karachi Sohan Halwa prepared with
              care for direct phone and WhatsApp orders.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#FFD60A] mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#FFF8E7]/85">
              <li>
                <a href="#home" className="hover:text-[#FFD60A] transition-colors py-0.5 inline-block">
                  Home
                </a>
              </li>
              <li>
                <a href="#sweets" className="hover:text-[#FFD60A] transition-colors py-0.5 inline-block">
                  Our Sweets
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FFD60A] transition-colors py-0.5 inline-block">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FFD60A] transition-colors py-0.5 inline-block">
                  Contact &amp; Order
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact, Facebook & Address */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#FFD60A] mb-3">
              Order Directly
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 text-[#FFF8E7]/90 hover:text-[#FFD60A] transition-colors py-1"
              >
                <Phone className="w-4 h-4 text-[#FFD60A] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Phone: {CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#FFF8E7]/90 hover:text-[#FFD60A] transition-colors py-1"
              >
                <MessageCircle className="w-4 h-4 text-[#FFD60A] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#FFF8E7]/90 hover:text-[#FFD60A] transition-colors py-1"
              >
                <Facebook className="w-4 h-4 text-[#FFD60A] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.facebookLabel}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#FFF8E7]/85 pt-1">
                <MapPin className="w-4 h-4 text-[#FFD60A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CONTACT_INFO.addressDisplay}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#FFF8E7]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8E7]/70">
          <p>© {currentYear} {CONTACT_INFO.brandName}. All rights reserved.</p>
          <p>{CONTACT_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
