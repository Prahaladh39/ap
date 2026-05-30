'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SplitText from '../SplitText';
import { HiArrowRight } from 'react-icons/hi2';
import {
  HiOutlineFire,
  HiOutlineEye,
  HiOutlineSpeakerWave,
} from 'react-icons/hi2';
import { GiFireExtinguisher, GiGasStove } from 'react-icons/gi';
import { MdSoupKitchen } from 'react-icons/md';
import Image from 'next/image';
import fireAlarmImg from '../../images/OIP.webp';
import fireHydrantImg from '../../images/fire-hydrant-systems-1.webp';
import gasSuppressionImg from '../../images/gas.webp';
import cctvImg from '../../images/cctv.webp';
import publicAddressImg from '../../images/public.webp';
import kitchenHoodImg from '../../images/Kitchen-hood-Systems.jpg';

const solutions = [
  {
    title: 'Fire Detection & Alarm Systems',
    description: 'Intelligent addressable and conventional fire alarm systems with multi-sensor technology for early detection. We deploy Honeywell, Morley, Agni, and Ravel panels tailored to your building code requirements.',
    tags: ['Addressable', 'Conventional', 'VESDA', 'Multi-Sensor'],
    icon: HiOutlineFire,
    accent: '#A21217',
    image: fireAlarmImg,
  },
  {
    title: 'Fire Hydrant & Sprinkler Systems',
    description: 'Comprehensive wet and dry riser systems, sprinkler networks, and hydrant points designed per IS/NBC standards. Full hydraulic calculations, pipe sizing, and pump selection for optimal coverage.',
    tags: ['Wet Riser', 'Dry Riser', 'Sprinklers', 'Pumps'],
    icon: GiFireExtinguisher,
    accent: '#A21217',
    image: fireHydrantImg,
  },
  {
    title: 'Gas Suppression Systems',
    description: 'Clean agent suppression using FM-200, Novec 1230, and CO2 for server rooms, data centers, and electrical panels. Zero residue, zero damage to sensitive equipment.',
    tags: ['FM-200', 'Novec 1230', 'CO2', 'Clean Agent'],
    icon: GiGasStove,
    accent: '#A21217',
    image: gasSuppressionImg,
  },
  {
    title: 'CCTV Surveillance Systems',
    description: 'Enterprise-grade IP surveillance with 4K cameras, facial recognition, ANPR, and centralized monitoring. Integration with access control and alarm systems for unified security.',
    tags: ['IP Cameras', '4K', 'Analytics', 'NVR'],
    icon: HiOutlineEye,
    accent: '#A21217',
    image: cctvImg,
  },
  {
    title: 'Public Address Systems',
    description: 'EN 54-16 compliant PA/VA systems with zone-based audio routing, automated emergency messaging, and seamless integration with fire alarm systems for directed evacuation.',
    tags: ['EN 54-16', 'Zone Audio', 'Evacuation', 'BGM'],
    icon: HiOutlineSpeakerWave,
    accent: '#A21217',
    image: publicAddressImg,
  },
  {
    title: 'Kitchen Hood Fire Protection',
    description: 'Specialized wet chemical and aerosol systems for commercial kitchens, exhaust hoods, and cooking equipment. Automatic detection and suppression with fuel shut-off integration.',
    tags: ['Wet Chemical', 'Auto Detect', 'Fuel Shutoff', 'UL 300'],
    icon: MdSoupKitchen,
    accent: '#A21217',
    image: kitchenHoodImg,
  },
];

function SolutionCard({ solution, index }: { solution: typeof solutions[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.5, 1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) scale(1)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
  };

  const Icon = solution.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="transition-transform duration-300 ease-out will-change-transform"
    >
      <div className={`grid lg:grid-cols-2 gap-0 ${isEven ? '' : 'lg:direction-rtl'}`}>
        {/* Content side */}
        <div className={`p-8 lg:p-12 xl:p-16 flex flex-col justify-center ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
          <motion.div
            initial={{ opacity: 0, x: isEven ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-sans font-semibold tracking-[0.15em] uppercase text-neutral-400">
                0{index + 1}
              </span>
            </div>
            <h3 className="text-2xl lg:text-3xl font-heading text-secondary mb-4 leading-tight">
              {solution.title}
            </h3>
            <p className="text-neutral-500 font-sans text-[15px] leading-relaxed mb-6">
              {solution.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {solution.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-neutral text-neutral-600 text-xs font-sans font-medium tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-primary text-sm font-sans font-semibold uppercase tracking-wider group"
            >
              Enquire Now
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Visual side */}
        <div className={`relative overflow-hidden ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px] relative group"
          >
            <Image
              src={solution.image}
              alt={solution.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FlagshipSolutions() {
  return (
    <section id="solutions" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-primary mb-4 block"
          >
            Our Solutions
          </motion.span>
          <SplitText
            text="Mission-Critical Safety Systems Built For Scale"
            className="text-3xl md:text-4xl lg:text-[2.75rem] text-secondary leading-[1.15] mb-6"
            as="h2"
          />
        </div>

        {/* Solution cards */}
        <div className="space-y-2">
          {solutions.map((solution, i) => (
            <div key={i} className="border border-neutral-200 hover:border-neutral-300 transition-colors">
              <SolutionCard solution={solution} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
