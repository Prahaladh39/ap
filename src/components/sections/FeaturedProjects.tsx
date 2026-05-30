'use client';

import { motion } from 'framer-motion';
import SplitText from '../SplitText';
import { HiArrowRight } from 'react-icons/hi2';
import Image from 'next/image';
import hospitalImg from '../../images/Hospital.jpg';
import industryImg from '../../images/industry.jpeg';
import commercialItImg from '../../images/commercial-it.jpg';
import hotelImg from '../../images/5-star-hotel.jpg';

const projects = [
  {
    title: 'Multi-Specialty Hospital',
    location: 'Kolkata, West Bengal',
    scope: '200-bed facility across 8 floors',
    systems: ['Fire Alarm System', 'Sprinkler Network', 'Public Address', 'CCTV Surveillance'],
    outcome: 'Full NBC compliance achieved. Zero fire incidents since installation.',
    area: '45,000 sq ft',
    image: hospitalImg,
  },
  {
    title: 'Industrial Manufacturing Unit',
    location: 'Haldia, West Bengal',
    scope: 'Chemical processing plant with hazardous zones',
    systems: ['Gas Detection System', 'Gas Suppression', 'Fire Hydrant', 'ECS System'],
    outcome: 'Reduced insurance premium by 30%. Passed all DGFASLI inspections.',
    area: '1,20,000 sq ft',
    image: industryImg,
  },
  {
    title: 'Commercial IT Park',
    location: 'Sector V, Salt Lake, Kolkata',
    scope: 'Multi-tenant office complex with server rooms',
    systems: ['Addressable Fire Alarm', 'FM-200 Suppression', 'CCTV', 'Access Control'],
    outcome: 'Secured LEED certification compliance for fire safety systems.',
    area: '2,00,000 sq ft',
    image: commercialItImg,
  },
  {
    title: 'Five-Star Hotel & Convention Center',
    location: 'Rajarhat, Kolkata',
    scope: '250-key hotel with 3 banquet halls and commercial kitchen',
    systems: ['Fire Detection', 'Kitchen Hood Suppression', 'Sprinklers', 'PA System'],
    outcome: 'Zero downtime during installation. Full operational within 45 days.',
    area: '80,000 sq ft',
    image: hotelImg,
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section-padding bg-neutral">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Featured Projects
          </motion.span>
          <SplitText
            text="Protecting Facilities That Protect People"
            className="text-3xl md:text-4xl lg:text-[2.75rem] text-secondary leading-[1.15] mb-6"
            as="h2"
          />
        </div>

        {/* Projects */}
        <div className="space-y-8">
          {projects.map((project, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="bg-white border border-neutral-200 hover:border-neutral-300 transition-colors"
              >
                <div className={`grid lg:grid-cols-5 gap-0`}>
                  {/* Visual */}
                  <div className={`lg:col-span-2 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="aspect-[3/2] lg:aspect-auto lg:h-full relative overflow-hidden group">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-3 p-8 lg:p-12 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-primary/5 text-primary text-xs font-sans font-semibold tracking-wider uppercase">
                        {project.area}
                      </span>
                      <span className="text-neutral-400 text-xs font-sans">
                        {project.location}
                      </span>
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-heading text-secondary mb-3">
                      {project.title}
                    </h3>

                    <p className="text-neutral-500 font-sans text-sm mb-6">
                      {project.scope}
                    </p>

                    <div className="mb-6">
                      <span className="text-xs font-sans font-semibold text-neutral-400 uppercase tracking-wider block mb-3">
                        Systems Installed
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {project.systems.map((sys) => (
                          <span key={sys} className="px-3 py-1.5 bg-neutral text-neutral-600 text-xs font-sans font-medium">
                            {sys}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-neutral-200">
                      <span className="text-xs font-sans font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                        Outcome
                      </span>
                      <p className="text-secondary font-sans text-sm font-medium">
                        {project.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary text-sm font-sans font-semibold uppercase tracking-wider group"
          >
            Discuss Your Project
            <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
