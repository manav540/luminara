import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageRoute } from '../../types';
import Button from '../UI/Button';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: PageRoute.HOME },
    { name: 'Properties', path: PageRoute.PROPERTIES },
    { name: 'Services', path: PageRoute.SERVICES },
    { name: 'About', path: PageRoute.ABOUT },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-2' : 'py-6'
        }`}
    >
      <div className={`mx-4 md:mx-auto max-w-7xl px-6 rounded-2xl transition-all duration-500 border border-white/0 ${isScrolled ? 'glass-nav py-3 border-white/10 shadow-lg backdrop-blur-xl bg-[#0f1115]/80' : 'bg-transparent py-4'
        }`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group relative z-50">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6 }}
            >
              <Hexagon className="w-8 h-8 text-white group-hover:text-sky-300 transition-colors" strokeWidth={1.5} />
            </motion.div>
            <span className="text-xl font-bold tracking-tight text-white font-serif">Luminara</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative text-sm font-medium text-white/70 hover:text-white transition-colors group"
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-sky-400 rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                )}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full duration-300 opacity-50" />
              </Link>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link to={PageRoute.CONTACT} className="hidden md:block">
              <Button variant="primary" className="py-2 px-5 text-xs hover:scale-105 transition-transform">
                Book Consultation
              </Button>
            </Link>
            <button
              className="md:hidden text-white z-50 relative"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.4 }}
            className="absolute top-20 left-4 right-4 md:hidden z-40"
          >
            <div className="glass-panel rounded-2xl p-6 flex flex-col gap-4 border border-white/10 shadow-2xl bg-[#0f1115]/90">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="text-lg font-medium text-white/80 hover:text-white block py-2 border-b border-white/5"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Link to={PageRoute.CONTACT} onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full mt-4">
                    Book Consultation
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;