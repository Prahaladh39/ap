'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SplitText from '../SplitText';
import { HiArrowRight } from 'react-icons/hi2';
import {
  FaIndustry,
  FaHospital,
  FaHotel,
  FaWarehouse,
} from 'react-icons/fa';
import { HiAcademicCap, HiBuildingOffice2 } from 'react-icons/hi2';

const facilityTypes = [
  { label: 'Factory', icon: FaIndustry },
  { label: 'Hospital', icon: FaHospital },
  { label: 'Hotel', icon: FaHotel },
  { label: 'School', icon: HiAcademicCap },
  { label: 'Commercial Building', icon: HiBuildingOffice2 },
  { label: 'Warehouse', icon: FaWarehouse },
];

export default function LeadForm() {
  const [selectedFacility, setSelectedFacility] = useState('');
  const [formState, setFormState] = useState({
    requirement: '',
    area: '',
    name: '',
    phone: '',
    email: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Form submission logic would go here
  };

  return (
    <section id="contact" className="section-padding bg-secondary relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="form-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#form-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left content */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-primary mb-4 block"
            >
              Start Your Project
            </motion.span>
            <SplitText
              text="Request A Free Site Assessment"
              className="text-3xl md:text-4xl lg:text-[2.75rem] text-white leading-[1.15] mb-6"
              as="h2"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-white/40 text-lg font-sans leading-relaxed mb-10"
            >
              Tell us about your facility and our engineering team will schedule a 
              complimentary on-site assessment within 48 hours.
            </motion.p>

            {/* Contact info */}
            <div className="space-y-6">
              <div className="border-l-2 border-primary pl-6">
                <span className="text-white/30 text-xs font-sans tracking-wider uppercase block mb-1">Phone</span>
                <a href="tel:+919831748814" className="text-white font-sans text-lg hover:text-primary transition-colors">
                  +91 9831 748 814
                </a>
              </div>
              <div className="border-l-2 border-primary pl-6">
                <span className="text-white/30 text-xs font-sans tracking-wider uppercase block mb-1">Email</span>
                <a href="mailto:info@apelectronics.co.in" className="text-white font-sans text-lg hover:text-primary transition-colors">
                  info@apelectronics.co.in
                </a>
              </div>
              <div className="border-l-2 border-primary pl-6">
                <span className="text-white/30 text-xs font-sans tracking-wider uppercase block mb-1">Office</span>
                <p className="text-white/70 font-sans text-sm leading-relaxed">
                  24B, Martinpara, Ground Floor,<br />
                  VIP Nagar, Kolkata - 700100
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-white/10 p-10 text-center"
              >
                <div className="w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white text-2xl">✓</span>
                </div>
                <h3 className="text-2xl font-heading text-white mb-3">Assessment Requested</h3>
                <p className="text-white/50 font-sans">
                  Our engineering team will contact you within 24 hours to schedule your free site assessment.
                </p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* Facility type */}
                <div>
                  <label className="text-white/50 text-xs font-sans tracking-wider uppercase block mb-4">
                    Facility Type
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {facilityTypes.map((type) => {
                      const Icon = type.icon;
                      const isSelected = selectedFacility === type.label;
                      return (
                        <button
                          key={type.label}
                          type="button"
                          onClick={() => setSelectedFacility(type.label)}
                          className={`p-4 border text-left transition-all duration-300 ${
                            isSelected
                              ? 'border-primary bg-primary/10 text-white'
                              : 'border-white/10 text-white/50 hover:border-white/20 hover:text-white/70'
                          }`}
                        >
                          <Icon className={`w-5 h-5 mb-2 ${isSelected ? 'text-primary' : ''}`} />
                          <span className="text-xs font-sans font-medium block">{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Requirement */}
                <div>
                  <label className="text-white/50 text-xs font-sans tracking-wider uppercase block mb-3">
                    Project Requirement
                  </label>
                  <textarea
                    value={formState.requirement}
                    onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                    rows={3}
                    placeholder="Describe your safety requirements..."
                    className="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-sans text-sm placeholder:text-white/20 focus:border-primary focus:shadow-none resize-none"
                  />
                </div>

                {/* Area */}
                <div>
                  <label className="text-white/50 text-xs font-sans tracking-wider uppercase block mb-3">
                    Estimated Area (sq ft)
                  </label>
                  <input
                    type="text"
                    value={formState.area}
                    onChange={(e) => setFormState({ ...formState, area: e.target.value })}
                    placeholder="e.g. 50,000 sq ft"
                    className="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-sans text-sm placeholder:text-white/20 focus:border-primary focus:shadow-none"
                  />
                </div>

                {/* Name + Phone row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 text-xs font-sans tracking-wider uppercase block mb-3">Name</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-sans text-sm placeholder:text-white/20 focus:border-primary focus:shadow-none"
                    />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs font-sans tracking-wider uppercase block mb-3">Phone</label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91"
                      className="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-sans text-sm placeholder:text-white/20 focus:border-primary focus:shadow-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-white/50 text-xs font-sans tracking-wider uppercase block mb-3">Email</label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-transparent border border-white/10 px-5 py-4 text-white font-sans text-sm placeholder:text-white/20 focus:border-primary focus:shadow-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-5 font-sans font-semibold text-sm uppercase tracking-[0.15em] hover:bg-primary-dark transition-colors flex items-center justify-center gap-3 group cursor-pointer"
                >
                  Schedule Your Site Assessment
                  <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-white/20 text-xs font-sans text-center">
                  Free consultation. No obligations. Response within 24 hours.
                </p>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
