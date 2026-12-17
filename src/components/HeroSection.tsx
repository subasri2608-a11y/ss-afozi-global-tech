import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroPhoenixDisplay } from './BrandMarks';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A1233] text-white py-16 sm:py-24 lg:py-28 border-b border-[#F2B705]/20"
    >
      {/* Subtle Grid & Circuit-Line Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M0 120H240L280 160H520" stroke="#F2B705" strokeWidth="1" />
        <path d="M1200 480H940L900 440H680" stroke="#F2B705" strokeWidth="1" />
        <circle cx="520" cy="160" r="3" fill="#F2B705" />
        <circle cx="680" cy="440" r="3" fill="#F2B705" />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs sm:text-sm font-bold tracking-[0.12em] text-[#F2B705] mb-4">
              IT SOLUTIONS &amp; DIGITAL ENGINEERING
            </p>

            <h1 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-white text-balance mb-6">
              We engineer digital products that drive growth.
            </h1>

            <p className="text-base sm:text-lg leading-[1.7] text-slate-300 max-w-[54ch] mb-9">
              SS AFOZI Global Tech designs and builds high-performance websites, custom
              software and AI-powered solutions for ambitious businesses.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 text-base font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center justify-center min-h-[50px] px-7 py-3.5 text-base font-bold text-white bg-white/5 hover:bg-white/10 border border-white/25 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <span>Explore our work</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Large Phoenix Logo on Navy Panel with Gold Glow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <HeroPhoenixDisplay />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
