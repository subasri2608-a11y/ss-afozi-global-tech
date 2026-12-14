import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { OriginalCompanyLogo } from './BrandMarks';
import { TechImage } from './TechImage';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Subtle Architectural Circuit Grid Backdrop on White Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #061638 1px, transparent 1px), linear-gradient(to bottom, #061638 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Brand Identity & Core Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Clean Unboxed Kicker (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#101B35] mb-5">
              <span className="font-display font-semibold tracking-wide text-[#061638]">
                SS AFOZI GLOBAL TECH
              </span>
              <span aria-hidden="true" className="text-[#9A720E]">
                ·
              </span>
              <span className="text-[#444444]">Technology • Innovation • Digital</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-[#101B35] text-balance mb-6">
              Building a Smarter Digital Tomorrow.
            </h1>

            <p className="text-base sm:text-lg leading-[1.7] text-[#444444] max-w-[56ch] mb-6">
              We bring technology, creativity and innovation together to create meaningful
              digital experiences and modern solutions for a connected world.
            </p>

            {/* Brand Meaning */}
            <p className="text-sm sm:text-base font-medium text-[#061638] mb-8 pt-4 border-t border-slate-200 max-w-[56ch]">
              <span className="font-display font-semibold text-[#9A720E]">AFOZI</span>
              <span aria-hidden="true" className="mx-2 text-slate-400">
                –
              </span>
              <span>A Future Of Zealous Innovation.</span>
            </p>

            {/* Primary CTA & Secondary Anchor */}
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#061638] bg-[#E8B52F] hover:bg-[#dfb026] rounded-lg border border-[#d6a31d] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#061638]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 py-2.5 text-sm sm:text-base font-semibold text-[#061638] hover:text-[#9A720E] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B52F] rounded-sm"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Global Network Visual + Golden Phoenix Emblem */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-2xl overflow-hidden bg-[#061638] border border-[#E8B52F]/35 shadow-sm flex flex-col justify-between min-h-[340px] sm:min-h-[420px]">
              {/* Abstract Global Network Background Image */}
              <div className="relative flex-1 min-h-[240px] overflow-hidden">
                <TechImage
                  src="/src/assets/images/hero_global_network_1797257813786.jpg"
                  alt="Abstract 3D global digital network and precision circuit connections in navy blue, white, and metallic gold"
                  fallbackTitle="SS AFOZI GLOBAL TECH"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061638] via-[#061638]/35 to-transparent"
                />
              </div>

              {/* Navy & Gold Original Brand Crest Bar */}
              <div className="relative z-10 px-6 py-5 sm:px-8 sm:py-6 bg-[#001038] border-t border-[#E8B52F]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <OriginalCompanyLogo
                  variant="flush"
                  className="shrink-0"
                  imgClassName="h-12 sm:h-14 w-auto max-w-full object-contain"
                />
                <div className="sm:text-right min-w-0">
                  <p className="text-xs sm:text-sm text-[#E8B52F] font-semibold">
                    A Future Of Zealous Innovation
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Technology • Innovation • Digital
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
