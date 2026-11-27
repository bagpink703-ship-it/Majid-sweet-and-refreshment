import { motion } from 'motion/react';
import { ArrowDown, Phone } from 'lucide-react';
import { CONTACT_INFO, SWEETS_PRODUCTS, SweetProduct } from '../data/sweets';
import { SweetImage } from './SweetImage';

interface HeroProps {
  onSelectSweet: (sweet: SweetProduct) => void;
}

export function Hero({ onSelectSweet }: HeroProps) {
  return (
    <section id="home" className="bg-pakistani-jali-cream relative overflow-hidden">
      {/* Main Hero Split */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-sm font-medium tracking-wide text-[#4B1E78] mb-3">
              Traditional Pakistani Mithai
            </p>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-[5.25rem] font-bold leading-[0.98] tracking-tight text-[#26113D] text-balance">
              {CONTACT_INFO.brandName}
            </h1>

            <p className="font-display italic text-2xl sm:text-[1.85rem] text-[#4B1E78] mt-3 leading-snug">
              {CONTACT_INFO.tagline}
            </p>

            <p className="mt-5 text-base sm:text-[1.0625rem] leading-relaxed text-[#56416B] max-w-xl">
              Handcrafted Pakistani classics: Small and Big Revari prepared in pure
              Desi Ghee, traditional Gajak made with sesame seeds and gur, and rich
              Karachi Sohan Halwa crafted with butter and Desi Ghee.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#sweets"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-[#4B1E78] text-[#FFF8E7] text-base font-semibold whitespace-nowrap shrink-0 hover:bg-[#361259] transition-colors duration-200 shadow-[0_8px_20px_rgba(75,30,120,0.18)]"
              >
                <span>View Sweets</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-lg bg-[#FFD60A] text-[#26113D] text-base font-semibold whitespace-nowrap shrink-0 hover:bg-[#f2c900] transition-colors duration-200 shadow-sm"
              >
                Order Now
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#4B1E78]/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#56416B]">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-[#26113D] hover:text-[#4B1E78] transition-colors py-1"
              >
                <Phone className="w-4 h-4 text-[#4B1E78]" aria-hidden="true" />
                <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-[#4B1E78]/35">
                ·
              </span>
              <span>Direct Phone &amp; WhatsApp Orders</span>
            </div>
          </motion.div>

          {/* Right Hero Real Photos 2x2 Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full rounded-2xl overflow-hidden bg-[#FFFDF7] p-3 sm:p-4 shadow-[0_20px_50px_rgba(75,30,120,0.14)] border border-[#4B1E78]/12 grid grid-cols-2 gap-3 sm:gap-4">
              {SWEETS_PRODUCTS.map((sweet) => (
                <button
                  key={sweet.id}
                  type="button"
                  onClick={() => onSelectSweet(sweet)}
                  className="group relative rounded-xl overflow-hidden aspect-square bg-[#F5ECD7] text-left focus-visible:ring-2 focus-visible:ring-[#4B1E78]"
                >
                  <SweetImage
                    src={sweet.image}
                    alt={sweet.alt}
                    fallbackTitle={sweet.shortLabel}
                    priority
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#26113D]/85 via-[#26113D]/40 to-transparent px-3 py-2.5">
                    <p className="text-xs sm:text-sm font-semibold text-[#FFF8E7] leading-tight">
                      {sweet.name}
                    </p>
                    <p className="text-xs font-bold text-[#FFD60A] tabular-nums">
                      {sweet.priceFormatted}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Featured Sweets Quick-Access Band */}
      <div className="bg-pakistani-jali-purple border-y border-[#FFD60A]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#FFF8E7]">
              Featured Sweets
            </h2>
            <a
              href="#sweets"
              className="text-sm font-medium text-[#FFD60A] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Browse full selection →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {SWEETS_PRODUCTS.map((sweet) => (
              <button
                key={sweet.id}
                type="button"
                onClick={() => onSelectSweet(sweet)}
                className="group text-left flex items-center gap-3.5 p-2.5 rounded-xl bg-[#361259]/75 hover:bg-[#361259] border border-[#FFF8E7]/12 hover:border-[#FFD60A]/50 transition-all duration-200 min-h-[68px]"
              >
                <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#26113D]">
                  <SweetImage
                    src={sweet.image}
                    alt={sweet.alt}
                    fallbackTitle={sweet.shortLabel}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#FFF8E7] truncate">
                    {sweet.name}
                  </p>
                  <p className="text-sm font-semibold text-[#FFD60A] tabular-nums mt-0.5">
                    {sweet.priceFormatted}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
