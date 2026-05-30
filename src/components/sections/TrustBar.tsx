'use client';

import Marquee from '../Marquee';
import { HiShieldCheck } from 'react-icons/hi2';

const trustItems = [
  'Since 1996',
  'Fire & Safety Specialists',
  'Commercial & Industrial Projects',
  'End-to-End Safety Solutions',
  'Kolkata & Eastern India',
  'NFPA Compliant Systems',
  '24/7 Emergency Support',
];

export default function TrustBar() {
  return (
    <section className="hidden md:block bg-neutral border-b border-neutral-200 py-3">
      <Marquee speed={50} pauseOnHover fade={false}>
        {trustItems.map((item, i) => (
          <div key={i} className="flex items-center mx-8">
            <HiShieldCheck className="w-4 h-4 text-primary mr-2 shrink-0" />
            <span className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-neutral-600 whitespace-nowrap">
              {item}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
