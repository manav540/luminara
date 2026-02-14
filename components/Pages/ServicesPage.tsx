import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../../constants';
import { Home, Key, TrendingUp, Shield, Globe, Sparkles, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
    'Home': <Home size={32} />,
    'TrendingUp': <TrendingUp size={32} />,
    'Key': <Key size={32} />,
    'Shield': <Shield size={32} />,
    'Globe': <Globe size={32} />,
    'Sparkles': <Sparkles size={32} />
};

const ServicesPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#0f1115] pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-6"
                    >
                        Our <span className="serif-accent italic text-sky-300">Services</span>
                    </motion.h1>
                    <p className="text-xl text-white/50 max-w-2xl mx-auto">
                        Tailored solutions for the modern investor and homeowner.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-sky-500/30 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 mb-6 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                {iconMap[service.icon]}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                            <p className="text-white/60 mb-8 leading-relaxed">{service.description}</p>

                            <ul className="space-y-3">
                                {[1, 2, 3].map((_, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-white/40">
                                        <CheckCircle2 size={16} className="text-sky-500" />
                                        <span>Premium feature included</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;
