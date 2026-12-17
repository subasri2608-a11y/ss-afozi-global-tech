import React from 'react';
import { Bot, Code2, Layers, PenTool } from 'lucide-react';
import { motion } from 'motion/react';

const SERVICES = [
  {
    number: '01',
    title: 'Web Development',
    description: 'Fast, secure, scalable websites and web apps.',
    icon: Code2,
  },
  {
    number: '02',
    title: 'Custom Software & Apps',
    description: 'Business tools, dashboards, billing and management systems.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'AI & Automation',
    description: 'AI assistants, workflow automation and smart integrations.',
    icon: Bot,
  },
  {
    number: '04',
    title: 'UI/UX & Branding',
    description: 'Clean interfaces, logos and brand systems.',
    icon: PenTool,
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-white border-b border-slate-200/80 py-16 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-bold tracking-[0.1em] text-[#996E00] mb-2">
            SERVICES
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] text-balance">
            Engineering capabilities built for modern enterprises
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
                className="rounded-2xl bg-[#F7F8FB] border border-slate-200 hover:border-[#F2B705]/70 transition-colors duration-150 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#0A1233] border border-[#F2B705]/40 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#F2B705]" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-bold text-slate-400 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A1233] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-[1.65] text-slate-600">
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
