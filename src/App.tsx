import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SWEETS_PRODUCTS, SweetProduct } from './data/sweets';

export default function App() {
  const [selectedSweetName, setSelectedSweetName] = useState<string>(
    SWEETS_PRODUCTS[0].name
  );

  function handleSelectSweetAndScrollToSweets(sweet: SweetProduct) {
    setSelectedSweetName(sweet.name);
    const el = document.getElementById('sweets');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleOrderInForm(sweet: SweetProduct) {
    setSelectedSweetName(sweet.name);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF8E7] text-[#26113D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#4B1E78] focus:text-[#FFF8E7] focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero onSelectSweet={handleSelectSweetAndScrollToSweets} />
          <ProductsSection onOrderInForm={handleOrderInForm} />
          <AboutSection />
          <ContactSection selectedSweetName={selectedSweetName} />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
