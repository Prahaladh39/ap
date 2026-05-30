'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePhone, HiOutlineMail } from 'react-icons/hi';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import MagneticButton from '../MagneticButton';

const navLinks = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top info bar */}
      <div className="hidden lg:block bg-secondary text-white/70 text-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-10">
          <div className="flex items-center gap-6">
            <a href="tel:+919831748814" className="flex items-center gap-2 hover:text-white transition-colors">
              <HiOutlinePhone className="w-3.5 h-3.5" />
              +91 9831 748 814
            </a>
            <a href="mailto:info@apelectronics.co.in" className="flex items-center gap-2 hover:text-white transition-colors">
              <HiOutlineMail className="w-3.5 h-3.5" />
              info@apelectronics.co.in
            </a>
          </div>
          <span className="text-white/40 text-xs tracking-widest uppercase">
            Engineering Safety Since 1996
          </span>
        </div>
      </div>

      {/* Main nav */}
      <motion.header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]'
            : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary flex items-center justify-center">
              <span className="text-white font-sans font-bold text-sm tracking-tight">AP</span>
            </div>
            <div className="hidden sm:block">
              <span className="block text-secondary font-sans font-semibold text-[15px] leading-tight tracking-tight">
                A.P. Electronics
              </span>
              <span className="block text-neutral-500 text-[10px] tracking-[0.2em] uppercase">
                Fire & Safety Solutions
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-sans font-medium text-neutral-600 hover:text-secondary transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <MagneticButton href="#contact" variant="primary" size="sm">
              Get Assessment
            </MagneticButton>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-secondary"
            aria-label="Open menu"
          >
            <HiBars3 className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-secondary"
          >
            <div className="flex items-center justify-between px-6 h-[72px]">
              <span className="text-white font-sans font-semibold text-lg">A.P. Electronics</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-white"
                aria-label="Close menu"
              >
                <HiXMark className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col px-6 pt-8 gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="text-2xl text-white/80 hover:text-white font-heading py-3 border-b border-white/10 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="absolute bottom-12 left-6 right-6">
              <a
                href="tel:+919831748814"
                className="block text-white/50 text-sm mb-2"
              >
                +91 9831 748 814
              </a>
              <a
                href="mailto:info@apelectronics.co.in"
                className="block text-white/50 text-sm"
              >
                info@apelectronics.co.in
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
