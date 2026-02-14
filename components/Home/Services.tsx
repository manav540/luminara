import React from 'react';
import { SERVICES } from '../../constants';
import { Home, Key, TrendingUp, ArrowRight, Shield, Globe, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import ParallaxSection from '../UI/ParallaxSection';

const iconMap: Record<string, React.ReactNode> = {
  'Home': <Home size={32} />,
  'TrendingUp': <TrendingUp size={32} />,
  'Key': <Key size={32} />,
  'Shield': <Shield size={32} />,
  'Globe': <Globe size={32} />,
  'Sparkles': <Sparkles size={32} />
};

const Services: React.FC = () => {
  // Use first 3 for home page
  const displayServices = SERVICES.slice(0, 3);

  return (
    <section className="py-32 relative bg-[#0f1115] overflow-hidden">
      {/* Background Elements */}
      <ParallaxSection offset={50} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
        <div className="w-[800px] h-[800px] bg-sky-900/10 rounded-full blur-[120px] pointer-events-none" />
      </ParallaxSection>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Comprehensive Real Estate <br /><span className="serif-accent italic text-sky-200">Solutions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            Whether you are buying, selling, or renting, we provide a seamless, transparent, and premium experience at every step.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayServices.map((service, index) => (
            <ParallaxSection key={service.id} offset={index % 2 === 0 ? 30 : -30}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group h-full"
              >
                <div className="h-full p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500 relative overflow-hidden">
                  {/* Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-500/0 via-transparent to-transparent group-hover:from-sky-500/10 transition-all duration-500" />

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white border border-white/10 mb-8 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300 shadow-xl">
                      {iconMap[service.icon]}
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-sky-300 transition-colors">{service.title}</h3>
                    <p className="text-white/50 leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <div className="flex items-center gap-2 text-sm font-medium text-white/40 group-hover:text-white transition-colors">
                      <span className="w-8 h-[1px] bg-white/20 group-hover:w-16 group-hover:bg-sky-400 transition-all duration-300" />
                      Learn more
                    </div>
                  </div>
                </div>
              </motion.div>
            </ParallaxSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;