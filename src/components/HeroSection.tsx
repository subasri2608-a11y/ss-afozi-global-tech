import React from 'react';
import { ArrowRight, Globe, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroPhoenixDisplay } from './BrandMarks';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="bg-[#F7F8FB] dark:bg-[#060B20] border-b border-slate-200/80 dark:border-white/10 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Headline, Subtext, Two Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#996E00] dark:text-[#F2B705] mb-4">
              SS AFOZI Global Tech · Surandai, Tamil Nadu
            </p>

            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.12] tracking-tight text-[#0A1233] dark:text-white text-balance mb-5">
              Websites, apps and AI tools that help local businesses grow.
            </h1>

            <p className="text-base sm:text-lg leading-[1.65] text-slate-600 dark:text-slate-300 max-w-[52ch] mb-8">
              We build fast, mobile-first websites, practical custom tools, and clean
              brand identities designed to turn everyday searches into direct calls and
              WhatsApp inquiries.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 text-base font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1233] dark:focus-visible:ring-[#F2B705]"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 text-base font-bold text-[#0A1233] dark:text-white bg-white dark:bg-[#0A1233] hover:bg-slate-50 dark:hover:bg-[#101C4D] border border-slate-300 dark:border-white/20 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <span>See our work</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Browser-Window Mockup with Large Phoenix Logo on Navy Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0A1233] shadow-sm overflow-hidden flex flex-col">
              {/* Browser Window Chrome */}
              <div className="bg-slate-100 dark:bg-[#060B20] border-b border-slate-200 dark:border-white/10 px-4 py-3 flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                </div>
                <div className="flex-1 bg-white dark:bg-[#0A1233] border border-slate-200 dark:border-white/10 rounded-md px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-300 truncate">
                  SS AFOZI Global Tech — Surandai Web &amp; AI Studio
                </div>
              </div>

              {/* Browser Viewport Content */}
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                {/* Large Phoenix Logo on Navy Panel */}
                <HeroPhoenixDisplay />

                {/* Clean 3-Tile Capability Preview Inside Browser Frame */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#F7F8FB] dark:bg-[#060B20] border border-slate-200/80 dark:border-white/10 p-3.5">
                    <Globe
                      className="w-4 h-4 text-[#0A1233] dark:text-[#F2B705] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-xs font-bold text-[#0A1233] dark:text-white">
                      Mobile-First Speed
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Built for phone shoppers
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F7F8FB] dark:bg-[#060B20] border border-slate-200/80 dark:border-white/10 p-3.5">
                    <MessageCircle
                      className="w-4 h-4 text-[#0A1233] dark:text-[#F2B705] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-xs font-bold text-[#0A1233] dark:text-white">
                      WhatsApp &amp; Call
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      1-tap direct customer leads
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F7F8FB] dark:bg-[#060B20] border border-slate-200/80 dark:border-white/10 p-3.5">
                    <MapPin
                      className="w-4 h-4 text-[#0A1233] dark:text-[#F2B705] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-xs font-bold text-[#0A1233] dark:text-white">
                      Maps Ready
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Easy local directions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
