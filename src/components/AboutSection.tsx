import { motion } from 'motion/react';

const CRAFT_PILLARS = [
  {
    number: '01.',
    title: 'Pure, Honest Ingredients',
    body: 'We prepare both Small and Big Revari in pure Desi Ghee, craft Gajak with toasted sesame seeds and gur, and enrich our Karachi Sohan Halwa with pure butter, Desi Ghee, coconut, and nuts.',
  },
  {
    number: '02.',
    title: 'Patient Preparation',
    body: 'Traditional sweets cannot be rushed. We simmer and fold each batch carefully so Revari stays crisp, Gajak flakes cleanly, and Karachi Sohan Halwa holds its rich butter and Desi Ghee depth.',
  },
  {
    number: '03.',
    title: 'Personal Order Care',
    body: 'From half-kilogram family treats to larger gift assortments, every order is confirmed personally by phone or WhatsApp before packing.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-pakistani-jali-purple text-[#FFF8E7] py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >
      {/* Delicate Traditional Pakistani Geometric Top Hairline */}
      <div
        aria-hidden="true"
        className="w-full h-px bg-gradient-to-r from-transparent via-[#FFD60A]/45 to-transparent mb-14 sm:mb-16"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#FFD60A] mb-2">
              About Majid Sweets
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-[#FFF8E7] text-balance">
              Crafted with Passion for Authentic Pakistani Flavors
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#FFF8E7]/88">
              <p>
                At Majid Sweets, our love for traditional mithai comes down to simple
                standards: warm aroma, honest ingredients, and unmistakable homemade
                taste.
              </p>
              <p>
                Whether you are sharing Desi Ghee Revari and sesame-gur Gajak over
                evening tea, or gifting butter and Desi Ghee Karachi Sohan Halwa to
                loved ones, we prepare each sweet with care so every bite feels
                familiar and memorable.
              </p>
            </div>
          </motion.div>

          {/* Craftsmanship Pillars Column */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            {CRAFT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl bg-[#361259]/75 border border-[#FFF8E7]/14 p-6 sm:p-7"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-2xl font-bold text-[#FFD60A] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#FFF8E7]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#FFF8E7]/82">
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="w-full h-px bg-gradient-to-r from-transparent via-[#FFD60A]/45 to-transparent mt-14 sm:mt-16"
      />
    </section>
  );
}
