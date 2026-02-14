import React from 'react';
import { TESTIMONIALS } from '../../constants';
import { Star, Quote } from 'lucide-react';
import Card from '../UI/Card';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-1/3 h-1/3 bg-sky-900/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-purple-900/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Client <span className="serif-accent italic text-white/70">Stories</span></h2>
          <p className="text-white/50">Trusted by over 2,000+ happy families and investors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <Card key={t.id} className="bg-white/5 border-white/5">
              <div className="mb-6 text-sky-400">
                <Quote size={40} strokeWidth={1} className="opacity-50" />
              </div>
              <p className="text-white/80 text-lg italic mb-8 leading-relaxed">"{t.quote}"</p>
              
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-white/20" />
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;