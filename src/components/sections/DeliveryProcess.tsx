'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SplitText from '../SplitText';

const steps = [
  {
    number: '01',
    title: 'Site Inspection',
    description: 'Our engineers conduct a comprehensive on-site survey to assess your facility layout, existing infrastructure, and unique environmental conditions.',
  },
  {
    number: '02',
    title: 'Risk Assessment',
    description: 'We identify fire hazards, vulnerability zones, compliance gaps, and regulatory requirements specific to your industry and building classification.',
  },
  {
    number: '03',
    title: 'System Design',
    description: 'Custom-engineered system architecture with detailed drawings, hydraulic calculations, equipment specifications, and NBC/NFPA compliance documentation.',
  },
  {
    number: '04',
    title: 'Installation',
    description: 'Professional installation by certified technicians with minimal disruption to your operations. All work meets IS standards and manufacturer specifications.',
  },
  {
    number: '05',
    title: 'Testing & Commissioning',
    description: 'Rigorous end-to-end system testing, loop verification, flow testing, and final commissioning with full documentation and compliance certificates.',
  },
  {
    number: '06',
    title: 'Ongoing Maintenance',
    description: 'Annual maintenance contracts with scheduled inspections, preventive servicing, 24/7 emergency support, and guaranteed response times.',
  },
];

export default function DeliveryProcess() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.2'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="process" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Our Process
          </motion.span>
          <SplitText
            text="From Assessment To Protection In Six Steps"
            className="text-3xl md:text-4xl lg:text-[2.75rem] text-secondary leading-[1.15] mb-6"
            as="h2"
          />
        </div>

        {/* Timeline */}
        <div ref={sectionRef} className="relative max-w-3xl mx-auto">
          {/* Timeline line background */}
          <div className="absolute left-6 lg:left-8 top-0 bottom-0 w-px bg-neutral-200" />
          {/* Timeline line progress */}
          <motion.div
            className="absolute left-6 lg:left-8 top-0 w-px bg-primary origin-top"
            style={{ height: lineHeight }}
          />

          <div className="space-y-12 lg:space-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative pl-16 lg:pl-20"
              >
                {/* Step number dot */}
                <div className="absolute left-0 top-0 w-12 h-12 lg:w-16 lg:h-16 bg-white border-2 border-neutral-200 flex items-center justify-center z-10">
                  <span className="text-sm lg:text-base font-sans font-bold text-primary">
                    {step.number}
                  </span>
                </div>

                <div className="pt-1 lg:pt-3">
                  <h3 className="text-xl lg:text-2xl font-heading text-secondary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-neutral-500 font-sans text-[15px] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
