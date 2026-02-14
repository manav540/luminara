import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Hero from './components/Home/Hero';
import FeaturedProperties from './components/Home/FeaturedProperties';
import Services from './components/Home/Services';
import Testimonials from './components/Home/Testimonials';
import PropertyGrid from './components/Properties/PropertyGrid';
import MarketChart from './components/MarketChart';
import AboutPage from './components/Pages/About';
import ServicesPage from './components/Pages/ServicesPage';
import ContactPage from './components/Pages/Contact';
import { PageRoute } from './types';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <>
    <Hero />
    <FeaturedProperties />
    <Services />
    <MarketChart />
    <Testimonials />
    <section className="py-32 bg-[#0f1115] text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-sky-900/10 blur-3xl pointer-events-none" />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to find your sanctuary?</h2>
        <p className="text-white/50 mb-10 text-lg">Begin your journey with Luminara Estates today.</p>
        <button className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-sky-50 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          Get Started
        </button>
      </div>
    </section>
  </>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="bg-[#0f1115] min-h-screen text-white selection:bg-sky-500/30 font-sans">
        <Navbar />
        <Routes>
          <Route path={PageRoute.HOME} element={<HomePage />} />
          <Route path={PageRoute.PROPERTIES} element={<PropertyGrid />} />
          <Route path={PageRoute.SERVICES} element={<ServicesPage />} />
          <Route path={PageRoute.ABOUT} element={<AboutPage />} />
          <Route path={PageRoute.CONTACT} element={<ContactPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;