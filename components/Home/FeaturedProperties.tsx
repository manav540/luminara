import React from 'react';
import { PROPERTIES } from '../../constants';
import { MapPin, Bed, Bath, Move, ArrowRight, Star } from 'lucide-react';
import Card from '../UI/Card';
import { Link } from 'react-router-dom';
import { PageRoute } from '../../types';
import { motion } from 'framer-motion';

const FeaturedProperties: React.FC = () => {
  // Take first 3 for the grid
  const featured = PROPERTIES.slice(0, 3);

  return (
    <section className="py-32 bg-[#0b0c0f] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div>
            <span className="text-sky-400 text-sm font-bold tracking-widest uppercase mb-3 block">Exclusive Listings</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Featured <span className="serif-accent italic font-normal text-white/50">Residences</span></h2>
          </div>
          <Link to={PageRoute.PROPERTIES} className="group flex items-center gap-2 text-white border-b border-white/30 pb-1 hover:border-white transition-colors">
            View All Properties <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {featured.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`
                group relative overflow-hidden rounded-3xl
                ${index === 0 ? 'lg:col-span-8 lg:row-span-2 h-[500px] lg:h-[600px]' : 'lg:col-span-4 h-[400px] lg:h-[284px]'}
              `}
            >
              <Card className="h-full p-0 border-none bg-transparent overflow-hidden rounded-3xl relative">
                <div className="absolute inset-0 z-0">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity" />
                </div>

                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide backdrop-blur-md border border-white/10 ${property.type === 'Sale' ? 'bg-white text-black' : 'bg-sky-500 text-white'}`}>
                    {property.type}
                  </div>
                  {property.featured && (
                    <div className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide backdrop-blur-md border border-white/10 bg-[#FFD700]/20 text-[#FFD700] flex items-center gap-1">
                      <Star size={10} fill="currentColor" /> Featured
                    </div>
                  )}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className={`${index === 0 ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'} font-bold text-white mb-2`}>{property.title}</h3>
                  <p className={`${index === 0 ? 'text-xl md:text-2xl' : 'text-lg'} font-medium text-sky-200 mb-4`}>{property.price}</p>

                  <div className="flex items-center gap-2 text-white/70 text-sm mb-6">
                    <MapPin size={16} className="text-sky-400" />
                    {property.location}
                  </div>

                  <div className="flex items-center gap-6 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-white/90 font-medium">
                      <Bed size={18} /> {property.beds} <span className="hidden sm:inline text-white/50 font-normal">Beds</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90 font-medium">
                      <Bath size={18} /> {property.baths} <span className="hidden sm:inline text-white/50 font-normal">Baths</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90 font-medium">
                      <Move size={18} /> {property.sqft} <span className="hidden sm:inline text-white/50 font-normal">sqft</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;