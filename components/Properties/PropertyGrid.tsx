import React, { useState } from 'react';
import { PROPERTIES } from '../../constants';
import Card from '../UI/Card';
import { MapPin, Bed, Bath, Move, Search, SlidersHorizontal } from 'lucide-react';

const PropertyGrid: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredProperties = filter === 'All' 
    ? PROPERTIES 
    : PROPERTIES.filter(p => p.type === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0f1115]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Discover <br /><span className="serif-accent italic text-white/60">Your Canvas</span></h1>
            <p className="text-white/50 max-w-md">Browse our exclusive collection of luxury properties available for sale and rent.</p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
             <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-white transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Search location..." 
                  className="bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-3 text-white placeholder:text-white/30 focus:bg-white/10 focus:border-white/30 focus:outline-none w-full sm:w-64 transition-all"
                />
             </div>
             <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
                {['All', 'Sale', 'Rent'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilter(type)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                      filter === type ? 'bg-white text-black shadow-lg' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <Card key={property.id} className="p-0 group cursor-pointer border-white/5 hover:border-white/20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
                <img 
                  src={property.image} 
                  alt={property.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115] via-transparent to-transparent opacity-80" />
                
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/10">
                  {property.type}
                </div>
              </div>

              <div className="p-6 relative -mt-12">
                <div className="glass-panel p-5 rounded-2xl border border-white/10 backdrop-blur-xl bg-[#0f1115]/60 group-hover:bg-[#0f1115]/80 transition-colors">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">{property.title}</h3>
                  <p className="text-white/60 text-sm mb-4 flex items-center gap-1">
                    <MapPin size={12} /> {property.location}
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 mb-4">
                     <div className="flex gap-4">
                        <span className="flex items-center gap-1 text-white/70 text-xs"><Bed size={14}/> {property.beds}</span>
                        <span className="flex items-center gap-1 text-white/70 text-xs"><Bath size={14}/> {property.baths}</span>
                        <span className="flex items-center gap-1 text-white/70 text-xs"><Move size={14}/> {property.sqft}</span>
                     </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-white">{property.price}</span>
                    <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-white hover:text-black hover:border-white transition-all">
                       <Search size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyGrid;