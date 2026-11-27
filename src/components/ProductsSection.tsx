import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ClipboardList } from 'lucide-react';
import {
  SWEETS_PRODUCTS,
  SweetCategory,
  SweetProduct,
  buildProductWhatsAppUrl,
} from '../data/sweets';
import { SweetImage } from './SweetImage';

interface ProductsSectionProps {
  onOrderInForm: (sweet: SweetProduct) => void;
}

const FILTER_OPTIONS: { value: SweetCategory; label: string }[] = [
  { value: 'all', label: 'All Sweets' },
  { value: 'revari', label: 'Revari' },
  { value: 'gajak', label: 'Gajak' },
  { value: 'sohan-halwa', label: 'Sohan Halwa' },
];

export function ProductsSection({ onOrderInForm }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SweetCategory>('all');

  const visibleProducts =
    activeCategory === 'all'
      ? SWEETS_PRODUCTS
      : SWEETS_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="sweets" className="py-16 sm:py-20 lg:py-24 bg-[#FFF8E7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#4B1E78]/12">
          <div>
            <p className="text-sm font-medium text-[#4B1E78] mb-2">
              Handcrafted Selection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26113D] leading-tight text-balance">
              Our Traditional Sweets
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter sweets by type"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#4B1E78]/6 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(tab.value)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#4B1E78] text-[#FFF8E7] shadow-sm'
                      : 'text-[#26113D] hover:bg-[#4B1E78]/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.38,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col bg-[#FFFDF7] rounded-2xl overflow-hidden shadow-[0_10px_32px_rgba(75,30,120,0.07)] hover:shadow-[0_16px_42px_rgba(75,30,120,0.12)] transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Product Image */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#F5ECD7]">
                <SweetImage
                  src={product.image}
                  alt={product.alt}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Card Details */}
              <div className="flex-1 flex flex-col p-6 sm:p-7">
                {/* Clean unboxed metadata */}
                <div className="flex items-center gap-2 text-xs font-medium text-[#56416B]">
                  <span>{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Freshly Packed per kg</span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#26113D] leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-lg sm:text-xl font-bold text-[#4B1E78] tabular-nums whitespace-nowrap shrink-0">
                    {product.priceFormatted}
                  </p>
                </div>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#56416B] flex-1">
                  {product.description}
                </p>

                {/* Order Actions */}
                <div className="mt-6 pt-5 border-t border-[#4B1E78]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={buildProductWhatsAppUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#FFD60A] text-[#26113D] text-sm sm:text-base font-semibold whitespace-nowrap hover:bg-[#f2c900] transition-colors duration-200 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onOrderInForm(product)}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-lg border border-[#4B1E78]/25 text-[#4B1E78] text-sm font-semibold whitespace-nowrap hover:bg-[#4B1E78]/6 transition-colors duration-200"
                  >
                    <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Order Form</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
