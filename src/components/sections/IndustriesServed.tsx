'use client';

import { motion } from 'framer-motion';
import SplitText from '../SplitText';
import {
  HiBuildingOffice2,
  HiBuildingStorefront,
  HiAcademicCap,
} from 'react-icons/hi2';
import { FaHospital, FaHotel, FaWarehouse, FaServer, FaIndustry, FaBuilding } from 'react-icons/fa';

const industries = [
  { name: 'Hospitals', icon: FaHospital, systems: 'Fire Alarm, PA, CCTV' },
  { name: 'Hotels', icon: FaHotel, systems: 'Sprinklers, Smoke Detection' },
  { name: 'Factories', icon: FaIndustry, systems: 'Gas Detection, Suppression' },
  { name: 'Warehouses', icon: FaWarehouse, systems: 'Hydrant, Fire Alarm' },
  { name: 'Educational Institutions', icon: HiAcademicCap, systems: 'PA, CCTV, Fire Alarm' },
  { name: 'Commercial Buildings', icon: HiBuildingOffice2, systems: 'Full Safety Suite' },
  { name: 'Data Centers', icon: FaServer, systems: 'Gas Suppression, VESDA' },
  { name: 'Shopping Malls', icon: HiBuildingStorefront, systems: 'Sprinklers, PA, CCTV' },
  { name: 'IT Parks', icon: FaBuilding, systems: 'Fire Detection, Access Control' },
];

export default function IndustriesServed() {
  return (
    <section id="industries" className="section-padding bg-secondary relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="ind-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ind-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Industries We Serve
          </motion.span>
          <SplitText
            text="Trusted Across Every Sector That Demands Safety"
            className="text-3xl md:text-4xl lg:text-[2.75rem] text-white leading-[1.15] mb-6"
            as="h2"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-white/40 text-lg font-sans leading-relaxed"
          >
            From critical healthcare environments to large-scale industrial complexes, 
            we engineer safety systems calibrated for each sector&apos;s unique risk profile.
          </motion.p>
        </div>

        {/* Industries grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-px bg-white/[0.06]">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-secondary hover:bg-secondary-light transition-all duration-500 group cursor-default"
              >
                <div className="p-8 lg:p-10 relative">
                  {/* Accent line */}
                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full" />
                  
                  <Icon className="w-7 h-7 text-white/20 mb-5 group-hover:text-primary transition-colors duration-500" />
                  <h3 className="text-lg font-heading text-white mb-2 group-hover:text-white transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-white/30 font-sans text-xs tracking-wider uppercase group-hover:text-white/50 transition-colors">
                    {industry.systems}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
