import React from 'react';
import { Code2, Cpu, Network, PenTool, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { TechImage } from './TechImage';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9A720E] mb-2">
            Capabilities
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#101B35] text-balance">
            Our Technology Services
          </h2>
        </div>

        {/* 12-Column Asymmetric Bento Grid for 5 Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* 01. Website Development (Featured Wide Card) */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-7 bg-white rounded-2xl border border-slate-200 hover:border-[#E8B52F]/70 transition-colors duration-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12"
          >
            <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                  </div>
                  <span className="font-display text-xs font-semibold text-slate-400 tabular-nums">
                    01
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#101B35] mb-3">
                  Website Development
                </h3>
                <p className="text-base leading-[1.65] text-[#444444]">
                  Creating modern, responsive and user-friendly websites for businesses.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-[#061638]">
                Responsive Architecture • Clean Performance
              </p>
            </div>

            <div className="sm:col-span-6 bg-slate-50 border-t sm:border-t-0 sm:border-l border-slate-200/80 min-h-[210px]">
              <TechImage
                src="/src/assets/images/service_web_interface_1797257816689.jpg"
                alt="3D modular web interface architecture with navy blue, white, and gold grid planes"
                fallbackTitle="Website Development"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.article>

          {/* 02. Mobile App Development */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 hover:border-[#E8B52F]/70 transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                </div>
                <span className="font-display text-xs font-semibold text-slate-400 tabular-nums">
                  02
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#101B35] mb-3">
                Mobile App Development
              </h3>
              <p className="text-base leading-[1.65] text-[#444444]">
                Designing intuitive mobile application experiences.
              </p>
            </div>

            {/* Clean Precision Vector Schematic */}
            <div
              aria-hidden="true"
              className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4"
            >
              <span className="text-xs font-medium text-[#061638]">
                Intuitive Interfaces • Cross-Device Polish
              </span>
              <svg viewBox="0 0 88 40" className="w-20 h-9 shrink-0" fill="none">
                <rect x="2" y="4" width="24" height="32" rx="4" stroke="#061638" strokeWidth="1.5" />
                <line x1="8" y1="11" x2="20" y2="11" stroke="#E8B52F" strokeWidth="2" strokeLinecap="round" />
                <line x1="8" y1="17" x2="18" y2="17" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="34" y="4" width="52" height="32" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                <circle cx="46" cy="20" r="6" stroke="#061638" strokeWidth="1.5" />
                <path d="M58 16H78M58 23H73" stroke="#E8B52F" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </div>
          </motion.article>

          {/* 03. Software Solutions */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 hover:border-[#E8B52F]/70 transition-colors duration-200 overflow-hidden flex flex-col justify-between"
          >
            <div className="h-44 bg-slate-50 border-b border-slate-200/80 overflow-hidden">
              <TechImage
                src="/src/assets/images/service_software_architecture_1797257817338.jpg"
                alt="3D isometric enterprise software modules connected with metallic gold data conduits"
                fallbackTitle="Software Solutions"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                  </div>
                  <span className="font-display text-xs font-semibold text-slate-400 tabular-nums">
                    03
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#101B35] mb-2.5">
                  Software Solutions
                </h3>
                <p className="text-base leading-[1.65] text-[#444444]">
                  Developing digital solutions to support business needs.
                </p>
              </div>
            </div>
          </motion.article>

          {/* 04. UI/UX Design */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 hover:border-[#E8B52F]/70 transition-colors duration-200 p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center">
                  <PenTool className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                </div>
                <span className="font-display text-xs font-semibold text-slate-400 tabular-nums">
                  04
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#101B35] mb-3">
                UI/UX Design
              </h3>
              <p className="text-base leading-[1.65] text-[#444444]">
                Creating meaningful, attractive and user-friendly digital experiences.
              </p>
            </div>

            {/* Clean Architectural Wireframe Visual */}
            <div
              aria-hidden="true"
              className="mt-6 rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4"
            >
              <svg viewBox="0 0 220 72" className="w-full h-16" fill="none">
                <rect x="4" y="6" width="90" height="60" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
                <rect x="14" y="16" width="42" height="6" rx="3" fill="#061638" />
                <rect x="14" y="28" width="66" height="4" rx="2" fill="#CBD5E1" />
                <rect x="14" y="36" width="54" height="4" rx="2" fill="#CBD5E1" />
                <rect x="14" y="48" width="28" height="8" rx="3" fill="#E8B52F" />

                <rect x="108" y="6" width="108" height="60" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
                <circle cx="132" cy="36" r="14" stroke="#061638" strokeWidth="1.5" />
                <path d="M132 22V36L142 42" stroke="#E8B52F" strokeWidth="2" strokeLinecap="round" />
                <line x1="156" y1="26" x2="202" y2="26" stroke="#061638" strokeWidth="2" strokeLinecap="round" />
                <line x1="156" y1="36" x2="196" y2="36" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
                <line x1="156" y1="46" x2="188" y2="46" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </motion.article>

          {/* 05. Digital Solutions (Navy Focal Anchor Card) */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-4 bg-[#061638] rounded-2xl border border-[#E8B52F]/40 p-7 flex flex-col justify-between text-white"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#E8B52F]/50 flex items-center justify-center">
                  <Network className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                </div>
                <span className="font-display text-xs font-semibold text-[#E8B52F] tabular-nums">
                  05
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-3">
                Digital Solutions
              </h3>
              <p className="text-base leading-[1.65] text-slate-200">
                Helping businesses build and strengthen their digital presence.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between gap-4"
            >
              <span className="text-xs font-medium text-[#E8B52F]">
                Connected Digital Growth
              </span>
              <svg viewBox="0 0 80 32" className="w-16 h-7 shrink-0" fill="none">
                <circle cx="12" cy="16" r="4" fill="#E8B52F" />
                <circle cx="40" cy="8" r="4" stroke="#E8B52F" strokeWidth="1.5" />
                <circle cx="40" cy="24" r="4" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="68" cy="16" r="4" fill="#E8B52F" />
                <path
                  d="M16 14.5L36 9M16 17.5L36 23M44 9L64 14.5M44 23L64 17.5"
                  stroke="#E8B52F"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                />
              </svg>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
