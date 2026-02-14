import React from 'react';
import { Hexagon, Instagram, Twitter, Facebook, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#0b0c0f] pt-24 pb-12 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-900/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <Hexagon className="w-8 h-8 text-white" strokeWidth={1.5} />
              <span className="text-2xl font-bold tracking-tight text-white">Luminara</span>
            </div>
            <p className="text-white/50 max-w-sm leading-relaxed">
              Redefining luxury living through immersive technology and curated architectural masterpieces.
            </p>
            <div className="flex items-center gap-4 pt-4">
              {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white hover:text-black transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-white font-medium">Explore</h4>
            <ul className="space-y-4">
              {['Properties', 'Neighborhoods', 'Agents', 'Market Reports'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-white font-medium">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Press', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="text-white font-medium">Stay Curated</h4>
            <p className="text-white/50 text-sm">
              Join our exclusive list for off-market previews.
            </p>
            <div className="flex items-center gap-2 p-1 bg-white/5 rounded-full border border-white/10 focus-within:border-white/30 transition-colors">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-transparent border-none text-white px-4 py-2 w-full focus:ring-0 placeholder:text-white/30 text-sm outline-none"
              />
              <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-medium hover:bg-sky-50 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            © 2024 Luminara Estates. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-white/30">
            <a href="#" className="hover:text-white/60">Privacy Policy</a>
            <a href="#" className="hover:text-white/60">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Big text effect at bottom */}
      <div className="absolute -bottom-10 left-0 w-full overflow-hidden opacity-[0.03] pointer-events-none select-none">
        <h1 className="text-[15vw] font-bold text-white leading-none text-center whitespace-nowrap">
          LUMINARA
        </h1>
      </div>
    </footer>
  );
};

export default Footer;