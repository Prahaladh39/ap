'use client';

import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { HiArrowUp } from 'react-icons/hi2';

const serviceLinks = [
  'Fire Detection & Alarm Systems',
  'Fire Hydrant & Sprinklers',
  'Gas Suppression Systems',
  'CCTV Surveillance',
  'Public Address Systems',
  'Kitchen Hood Protection',
];

const quickLinks = [
  { label: 'About Us', href: '#' },
  { label: 'Services', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
  { label: 'Careers', href: '#' },
];

const socialLinks = [
  { icon: FaFacebookF, href: 'https://www.facebook.com/profile.php?id=61558142679943', label: 'Facebook' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaWhatsapp, href: 'https://wa.me/919831748814', label: 'WhatsApp' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-secondary relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="footer-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top section */}
        <div className="pt-20 pb-16 grid lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary flex items-center justify-center">
                <span className="text-white font-sans font-bold text-sm">AP</span>
              </div>
              <div>
                <span className="block text-white font-sans font-semibold text-sm">A.P. Electronics</span>
                <span className="block text-white/30 text-[10px] tracking-[0.2em] uppercase">Fire & Safety</span>
              </div>
            </div>
            <p className="text-white/30 font-sans text-sm leading-relaxed mb-6">
              Leading fire safety and protection company in India, delivering integrated 
              safety solutions since 1996.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/30 font-sans text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#solutions"
                    className="text-white/30 font-sans text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase mb-6">
              Contact
            </h4>
            <div className="space-y-5">
              <div>
                <span className="text-white/20 text-xs font-sans tracking-wider uppercase block mb-1.5">Address</span>
                <p className="text-white/50 font-sans text-sm leading-relaxed">
                  24B, Martinpara, Ground Floor,<br />
                  VIP Nagar, Kolkata - 700100
                </p>
              </div>
              <div>
                <span className="text-white/20 text-xs font-sans tracking-wider uppercase block mb-1.5">Phone</span>
                <a href="tel:+919831748814" className="text-white/50 font-sans text-sm hover:text-white transition-colors block">
                  +91 9831 748 814
                </a>
                <a href="tel:+918013556123" className="text-white/50 font-sans text-sm hover:text-white transition-colors block">
                  +91 8013 556 123
                </a>
              </div>
              <div>
                <span className="text-white/20 text-xs font-sans tracking-wider uppercase block mb-1.5">Email</span>
                <a href="mailto:info@apelectronics.co.in" className="text-white/50 font-sans text-sm hover:text-white transition-colors">
                  info@apelectronics.co.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 font-sans text-xs">
            &copy; {new Date().getFullYear()} A.P. Electronics. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/20 font-sans text-xs hover:text-white/40 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/20 font-sans text-xs hover:text-white/40 transition-colors">
              Terms & Conditions
            </a>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-primary transition-all duration-300 cursor-pointer"
            aria-label="Scroll to top"
          >
            <HiArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
