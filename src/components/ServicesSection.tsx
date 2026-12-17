import React from 'react';
import { Code2, Cpu, Palette, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const SERVICES = [
  {
    number: '01',
    title: 'Website development',
    description:
      'Clean, fast-loading websites designed for mobile phones first, complete with click-to-call, WhatsApp inquiry buttons, and Google Maps links.',
    icon: Code2,
  },
  {
    number: '02',
    title: 'Custom apps and tools',
    description:
      'Tailored web apps, digital product catalogues, booking workflows, and practical AI-assisted tools built around your daily business operations.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Design and branding',
    description:
      'Cohesive logos, brand colour kits, promotional posters, and social media visuals that give your business a clear, trustworthy look.',
    icon: Palette,
  },
  {
    number: '04',
    title: 'Care and maintenance',
    description:
      'Dependable monthly updates, text and photo changes, uptime checks, and direct technical support whenever you need an adjustment.',
    icon: ShieldCheck,
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-white dark:bg-[#0A1233] border-b border-slate-200/80 dark:border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#996E00] dark:text-[#F2B705] mb-2">
            Services
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] dark:text-white text-balance">
            Focused IT services for growing businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl bg-[#F7F8FB] dark:bg-[#060B20] border border-slate-200 dark:border-white/10 hover:border-[#F2B705]/70 dark:hover:border-[#F2B705]/60 transition-colors duration-150 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#0A1233] dark:bg-[#101C4D] border border-[#F2B705]/40 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A1233] dark:text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-[1.65] text-slate-600 dark:text-slate-300">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
