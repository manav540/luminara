import React from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';
import HeroBackground from '../3D/HeroBackground';
import ParallaxSection from '../UI/ParallaxSection';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#0f1115]">
      {/* 3D Background - slower movement for depth */}
      <ParallaxSection offset={30} className="absolute inset-0 z-0">
        <HeroBackground />
      </ParallaxSection>

      {/* Background Gradient/Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f1115]/20 to-[#0f1115] z-0 pointer-events-none" />

      {/* Floating UI Elements (Parallax feel) - faster movement */}
      <ParallaxSection offset={-40} className="absolute top-1/3 right-[10%] hidden lg:block z-10">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="glass-panel p-5 rounded-2xl flex items-center gap-4 max-w-xs border-l-4 border-sky-400">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white backdrop-blur-md">
              <span className="font-bold font-serif">A+</span>
            </div>
            <div>
              <p className="text-white text-sm font-medium">Design Excellence</p>
              <p className="text-white/50 text-xs">Award winning estates</p>
            </div>
          </div>
        </motion.div>
      </ParallaxSection>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center space-y-8 pt-20">
        <ParallaxSection offset={-20}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            <span className="text-xs uppercase tracking-widest text-white/90">Curated Living Spaces</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1] mt-8">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Elevate Your
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-white to-sky-200 serif-accent italic pb-2"
              >
                Living Standard
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed mt-6"
          >
            Discover a curated collection of the world's most extraordinary homes,
            where architectural brilliance meets timeless comfort.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Button variant="primary" className="w-full sm:w-auto min-w-[180px] h-12 text-sm shadow-[0_0_30px_-10px_rgba(56,189,248,0.5)]">
              Explore Properties
            </Button>
            <Button variant="outline" className="w-full sm:w-auto min-w-[180px] h-12 text-sm backdrop-blur-md">
              Sell Your Home
            </Button>
          </motion.div>
        </ParallaxSection>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ArrowDown size={20} className="animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;