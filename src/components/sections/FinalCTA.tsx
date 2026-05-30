'use client';

import { motion } from 'framer-motion';
import SplitText from '../SplitText';
import MagneticButton from '../MagneticButton';
import { HiArrowRight } from 'react-icons/hi2';

export default function FinalCTA() {
  return (
    <section className="relative py-28 lg:py-36 bg-white overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-neutral-200" />
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '30%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute top-0 left-0 h-px bg-primary"
      />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="text-xs font-sans font-semibold tracking-[0.3em] uppercase text-primary">
            Your Facility Deserves The Best
          </span>
        </motion.div>

        <SplitText
          text="Protection. Compliance. Business Continuity."
          className="text-3xl md:text-4xl lg:text-5xl text-secondary leading-[1.15] mb-8"
          as="h2"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-neutral-500 text-lg font-sans leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Every day without a proper fire safety system is a day your business, 
          your people, and your assets are at risk. Let our engineers design a 
          protection system built for your specific facility.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton href="#contact" variant="primary" size="lg">
            Schedule Your Site Assessment
            <HiArrowRight className="w-4 h-4" />
          </MagneticButton>
          <a
            href="tel:+919831748814"
            className="text-sm font-sans font-medium text-neutral-500 hover:text-secondary transition-colors"
          >
            or call +91 9831 748 814
          </a>
        </motion.div>
      </div>
    </section>
  );
}
