'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SplitText from '../SplitText';
import MagneticButton from '../MagneticButton';
import { HiArrowRight, HiPlay } from 'react-icons/hi2';
import { useMousePosition } from '@/hooks/useMousePosition';
import Image from 'next/image';
import heroBg from '@/images/hero-bg.png';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const mouse = useMousePosition();

  const parallaxX = (mouse.x - (typeof window !== 'undefined' ? window.innerWidth / 2 : 0)) * 0.02;
  const parallaxY = (mouse.y - (typeof window !== 'undefined' ? window.innerHeight / 2 : 0)) * 0.02;

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary/5 border border-primary/10 text-primary text-[10px] sm:text-xs font-sans font-semibold tracking-[0.1em] sm:tracking-[0.2em] uppercase text-center sm:text-left justify-center sm:justify-start w-full sm:w-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
                Trusted by 500+ Facilities Across India
              </span>
            </motion.div>

            <SplitText
              text="Protect Your Facility. Safeguard Your Business."
              className="text-[2.75rem] md:text-[3.5rem] lg:text-[3.75rem] leading-[1.05] text-secondary mb-6"
              as="h1"
              delay={0.3}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-lg mb-10 font-sans"
            >
              We design, install, and maintain mission-critical fire detection,
              suppression, and surveillance systems for enterprises that cannot
              afford downtime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <div className="w-full sm:w-auto flex">
                <MagneticButton href="#contact" variant="primary" size="lg" className="w-full justify-center">
                  Book A Free Site Assessment
                  <HiArrowRight className="w-4 h-4 shrink-0" />
                </MagneticButton>
              </div>
              <div className="w-full sm:w-auto flex">
                <MagneticButton href="#solutions" variant="outline" size="lg" className="w-full justify-center">
                  <HiPlay className="w-4 h-4 shrink-0" />
                  Explore Safety Solutions
                </MagneticButton>
              </div>
            </motion.div>

            {/* Trust proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-12 pt-8 border-t border-neutral-200"
            >
              <div className="grid grid-cols-3 items-center text-center sm:text-left divide-x divide-neutral-200 mt-4 sm:mt-0">
                <div className="px-1 sm:px-0 sm:pr-8">
                  <span className="block text-xl sm:text-2xl font-heading text-secondary">28+</span>
                  <span className="text-[9px] sm:text-xs text-neutral-500 font-sans uppercase tracking-[0.1em] sm:tracking-wider">Years</span>
                </div>
                <div className="px-1 sm:px-8">
                  <span className="block text-xl sm:text-2xl font-heading text-secondary">500+</span>
                  <span className="text-[9px] sm:text-xs text-neutral-500 font-sans uppercase tracking-[0.1em] sm:tracking-wider">Projects</span>
                </div>
                <div className="px-1 sm:px-8 sm:pr-0">
                  <span className="block text-xl sm:text-2xl font-heading text-secondary">24/7</span>
                  <span className="text-[9px] sm:text-xs text-neutral-500 font-sans uppercase tracking-[0.1em] sm:tracking-wider">Support</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right image */}
          <div className="relative">
            <motion.div
              style={{ y, scale: imageScale }}
              className="relative"
            >
              <motion.div
                animate={{ x: parallaxX, y: parallaxY }}
                transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                className="relative aspect-[4/5] overflow-hidden"
              >
                {/* Image mask reveal */}
                <motion.div
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ clipPath: 'inset(0% 0 0 0)' }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.77, 0, 0.175, 1] }}
                  className="absolute inset-0"
                >
                  <div className="w-full h-full relative">
                    <Image
                      src={heroBg}
                      alt="Mission Critical Safety Systems"
                      fill
                      priority
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-secondary/10 mix-blend-multiply" />
                    {/* Accent line */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-primary z-10" />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute -bottom-6 -left-6 w-24 h-24 border border-primary/20 hidden lg:block"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.7, duration: 0.8 }}
              className="absolute -top-6 -right-6 w-16 h-16 bg-primary/5 hidden lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
