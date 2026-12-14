import React from 'react';
import { motion } from 'motion/react';
import { TechImage } from './TechImage';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-2 lg:order-1 flex"
          >
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]">
              <TechImage
                src="/src/assets/images/about_tech_prism_1797257816001.jpg"
                alt="Minimalist 3D glass circuit layers above a deep navy base symbolizing modern digital engineering"
                fallbackTitle="Modern Digital Engineering"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Editorial Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9A720E] mb-3">
              Who We Are
            </p>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#101B35] text-balance mb-6">
              About SS AFOZI GLOBAL TECH
            </h2>

            <div className="space-y-4 text-base leading-[1.7] text-[#444444] max-w-[60ch]">
              <p>
                SS AFOZI GLOBAL TECH is an emerging technology-focused brand dedicated to
                creating modern digital solutions for businesses and individuals.
              </p>
              <p>
                We combine technology, creativity and innovation to help businesses
                strengthen their digital presence and move towards a smarter digital
                future.
              </p>
              <p>
                Our focus is on building meaningful digital experiences through
                thoughtful design and modern technology.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#061638]">
              <span>Thoughtful Design</span>
              <span aria-hidden="true" className="text-[#E8B52F]">
                •
              </span>
              <span>Modern Technology</span>
              <span aria-hidden="true" className="text-[#E8B52F]">
                •
              </span>
              <span>Meaningful Digital Experiences</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
