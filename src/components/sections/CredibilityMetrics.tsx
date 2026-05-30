'use client';

import { motion } from 'framer-motion';
import { useCounter } from '@/hooks/useCounter';
import { HiClock, HiBuildingOffice2, HiCog6Tooth, HiShieldCheck } from 'react-icons/hi2';

const metrics = [
  { end: 28, suffix: '+', label: 'Years Experience', sublabel: 'Since 1996', icon: HiClock },
  { end: 500, suffix: '+', label: 'Projects Delivered', sublabel: 'Across India', icon: HiBuildingOffice2 },
  { end: 11, suffix: '+', label: 'Industries Served', sublabel: 'Diverse Sectors', icon: HiCog6Tooth },
  { end: 24, suffix: '/7', label: 'Support Coverage', sublabel: 'Always Available', icon: HiShieldCheck },
];

function MetricCard({ end, suffix, label, sublabel, icon: Icon, index }: {
  end: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
}) {
  const { ref, display } = useCounter({ end, suffix });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative group"
    >
      <div className="text-center px-6 py-10 lg:py-12">
        <Icon className="w-5 h-5 text-primary mx-auto mb-4 opacity-60" />
        <span className="block text-4xl lg:text-5xl font-heading text-secondary mb-2">
          {display}
        </span>
        <span className="block text-sm font-sans font-semibold text-secondary uppercase tracking-[0.1em] mb-1">
          {label}
        </span>
        <span className="block text-xs font-sans text-neutral-400">
          {sublabel}
        </span>
      </div>
    </motion.div>
  );
}

export default function CredibilityMetrics() {
  return (
    <section className="relative bg-neutral border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <div key={i} className={`${i < metrics.length - 1 ? 'lg:border-r border-neutral-200' : ''} ${i === 0 || i === 2 ? 'border-r border-neutral-200 lg:border-r' : ''}`}>
              <MetricCard {...metric} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
