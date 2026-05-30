'use client';

import { motion } from 'framer-motion';
import Marquee from '../Marquee';

const partners = [
  'Honeywell',
  'Morley',
  'Agni',
  'Ravel',
  'Novec',
  'Hikvision',
  'Bosch',
  'Notifier',
  'Minimax',
  'Tyco',
  'FirePro',
  'Kidde',
];

export default function Partners() {
  return (
    <section className="py-20 bg-white border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-neutral-800 block">
            Technology & Brand Partners
          </span>
        </motion.div>
      </div>

      {/* First row */}
      <Marquee speed={35} pauseOnHover className="mb-6">
        {partners.slice(0, 6).map((partner, i) => (
          <div
            key={i}
            className="mx-4 sm:mx-8 px-6 py-3 sm:px-8 sm:py-4 border border-neutral-200 hover:border-primary/30 transition-all duration-300 group cursor-default"
          >
            <span className="text-base sm:text-lg font-heading text-neutral-700 group-hover:text-secondary transition-colors duration-300">
              {partner}
            </span>
          </div>
        ))}
      </Marquee>

      {/* Second row - reverse */}
      <Marquee speed={30} reverse pauseOnHover>
        {partners.slice(6).map((partner, i) => (
          <div
            key={i}
            className="mx-4 sm:mx-8 px-6 py-3 sm:px-8 sm:py-4 border border-neutral-200 hover:border-primary/30 transition-all duration-300 group cursor-default"
          >
            <span className="text-base sm:text-lg font-heading text-neutral-700 group-hover:text-secondary transition-colors duration-300">
              {partner}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
