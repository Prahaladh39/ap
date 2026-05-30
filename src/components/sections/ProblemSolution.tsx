'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplitText from '../SplitText';
import { HiExclamationTriangle, HiShieldCheck, HiArrowRight } from 'react-icons/hi2';

const problems = [
  {
    problem: 'Fire Hazards',
    description: 'Undetected fires can destroy entire facilities in minutes, causing irreversible damage to assets and lives.',
    solution: 'Fire Detection & Alarm Systems',
    solutionDesc: 'Intelligent addressable systems with early smoke detection, instant alerts, and zone-based isolation for rapid response.',
    icon: 'fire',
  },
  {
    problem: 'Gas Leakage Risks',
    description: 'Unmonitored gas leaks create invisible threats — from toxic exposure to catastrophic explosions.',
    solution: 'Gas Detection & Suppression',
    solutionDesc: 'Continuous monitoring with precision sensors, automated shutdown, and clean-agent suppression to neutralize threats instantly.',
    icon: 'gas',
  },
  {
    problem: 'Surveillance Blind Spots',
    description: 'Unmonitored zones become targets for theft, vandalism, and unauthorized access — threatening compliance and safety.',
    solution: 'CCTV Surveillance Systems',
    solutionDesc: 'IP-based HD/4K camera networks with analytics, night vision, and remote monitoring for complete facility visibility.',
    icon: 'eye',
  },
  {
    problem: 'Emergency Communication Failures',
    description: 'When alarms sound and panic spreads, unclear communication turns an emergency into a catastrophe.',
    solution: 'Public Address Systems',
    solutionDesc: 'Zone-configurable PA systems integrated with fire alarms for automated evacuation messaging and real-time voice guidance.',
    icon: 'speaker',
  },
];

export default function ProblemSolution() {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    setFlippedCards(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            The Risks You Face
          </motion.span>
          <SplitText
            text="Every Facility Has Vulnerabilities. We Eliminate Them."
            className="text-3xl md:text-4xl lg:text-[2.75rem] text-secondary leading-[1.15] mb-6"
            as="h2"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-neutral-500 text-lg font-sans leading-relaxed"
          >
            Click each risk to reveal how we solve it.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((item, i) => {
            const isFlipped = flippedCards.has(i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => toggleCard(i)}
                className="relative cursor-pointer group min-h-[280px]"
              >
                <div className="perspective-1000 w-full h-full">
                  <AnimatePresence mode="wait">
                    {!isFlipped ? (
                      <motion.div
                        key="problem"
                        initial={{ rotateY: -90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={{ rotateY: 90, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full"
                      >
                        <div className="bg-neutral p-8 lg:p-10 h-full border border-neutral-200 hover:border-primary/20 transition-colors relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full" />
                          <HiExclamationTriangle className="w-6 h-6 text-primary mb-5" />
                          <h3 className="text-xl lg:text-2xl font-heading text-secondary mb-3">
                            {item.problem}
                          </h3>
                          <p className="text-neutral-500 font-sans text-sm leading-relaxed mb-6">
                            {item.description}
                          </p>
                          <div className="flex items-center gap-2 text-primary text-xs font-sans font-semibold uppercase tracking-wider">
                            See our solution
                            <HiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="solution"
                        initial={{ rotateY: -90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={{ rotateY: 90, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full"
                      >
                        <div className="bg-secondary p-8 lg:p-10 h-full relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full" />
                          <HiShieldCheck className="w-6 h-6 text-primary mb-5" />
                          <h3 className="text-xl lg:text-2xl font-heading text-white mb-3">
                            {item.solution}
                          </h3>
                          <p className="text-white/60 font-sans text-sm leading-relaxed mb-6">
                            {item.solutionDesc}
                          </p>
                          <div className="flex items-center gap-2 text-primary text-xs font-sans font-semibold uppercase tracking-wider">
                            View problem
                            <HiArrowRight className="w-3.5 h-3.5 rotate-180" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
