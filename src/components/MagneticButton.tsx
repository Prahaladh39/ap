'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export default function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  variant = 'primary',
  size = 'md',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = {
    primary:
      'bg-primary text-white hover:bg-primary-dark',
    secondary:
      'bg-secondary text-white hover:bg-secondary-light',
    outline:
      'bg-transparent border-2 border-secondary text-secondary hover:bg-secondary hover:text-white',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm',
    md: 'px-6 py-3 text-sm sm:px-8 sm:py-3.5 sm:text-base',
    lg: 'px-6 py-3.5 text-sm sm:px-10 sm:py-4.5 sm:text-lg',
  };

  const Tag = href ? 'a' : 'button';
  const tagProps = href ? { href } : { onClick };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="magnetic-wrap"
    >
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      >
        <Tag
          {...(tagProps as Record<string, unknown>)}
          className={`
            relative inline-flex items-center justify-center gap-2
            font-sans font-medium tracking-wide uppercase
            rounded-none transition-all duration-300 cursor-pointer
            ${baseStyles[variant]}
            ${sizeStyles[size]}
            ${className}
          `}
        >
          <span className="relative z-10">{children}</span>
        </Tag>
      </motion.div>
    </div>
  );
}
