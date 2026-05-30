'use client';

import { motion } from 'framer-motion';
import SplitText from '../SplitText';
import { HiStar } from 'react-icons/hi2';

const testimonials = [
  {
    quote: 'A.P. Electronics transformed our factory safety infrastructure completely. Their team understood our complex requirements for the chemical processing areas and delivered a comprehensive solution that passed all regulatory audits on the first attempt.',
    name: 'Rajesh Kumar',
    designation: 'Plant Manager',
    company: 'Industrial Manufacturing, Haldia',
    rating: 5,
  },
  {
    quote: 'We chose AP Electronics for our hospital fire safety upgrade based on their reputation. The installation was completed without any disruption to our patient care operations. Their 24/7 support gives us peace of mind that our systems will always function when needed.',
    name: 'Dr. Ananya Ghosh',
    designation: 'Director of Administration',
    company: 'Multi-Specialty Hospital, Kolkata',
    rating: 5,
  },
  {
    quote: 'The level of technical expertise and professionalism is outstanding. They designed a custom gas suppression system for our server room that meets all our compliance requirements. The team is highly responsive and the maintenance service is excellent.',
    name: 'Saurav Banerjee',
    designation: 'IT Infrastructure Head',
    company: 'IT Park, Salt Lake',
    rating: 5,
  },
  {
    quote: 'From fire alarms to kitchen hood suppression to CCTV — AP Electronics handled everything for our hotel. Their single-vendor approach simplified our operations massively. The quality of equipment and workmanship is genuinely top-tier.',
    name: 'Amit Sharma',
    designation: 'General Manager',
    company: 'Five-Star Hotel, Rajarhat',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Client Testimonials
          </motion.span>
          <SplitText
            text="Trusted By Facilities That Cannot Afford Failure"
            className="text-3xl md:text-4xl lg:text-[2.75rem] text-secondary leading-[1.15]"
            as="h2"
          />
        </div>

        {/* Stacked testimonials */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-neutral p-8 lg:p-10 relative group hover:bg-neutral/80 transition-colors"
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-8 text-6xl font-heading text-primary/10 leading-none select-none">
                &ldquo;
              </div>

              {/* Rating */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <HiStar key={j} className="w-4 h-4 text-primary" />
                ))}
              </div>

              <p className="text-secondary/80 font-sans text-[15px] leading-relaxed mb-8 relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="border-t border-neutral-200 pt-5">
                <div className="flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center shrink-0">
                    <span className="text-white font-sans font-bold text-xs">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <span className="block text-sm font-sans font-semibold text-secondary">
                      {testimonial.name}
                    </span>
                    <span className="block text-xs font-sans text-neutral-500">
                      {testimonial.designation}, {testimonial.company}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Review badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 border border-neutral-200 bg-white">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map(j => (
                <HiStar key={j} className="w-4 h-4 text-primary" />
              ))}
            </div>
            <span className="text-sm font-sans text-neutral-600">
              4.8 / 5.0 on Google Reviews
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
