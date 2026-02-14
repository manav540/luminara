import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, History } from 'lucide-react';
import ParallaxSection from '../UI/ParallaxSection';

const AboutPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#0f1115] pt-32 pb-20 overflow-hidden">
            {/* Header */}
            <section className="relative px-6 mb-32">
                <ParallaxSection offset={-20} className="max-w-4xl mx-auto text-center">
                    <motion.span
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                        className="text-sky-400 font-medium tracking-widest uppercase text-sm mb-4 block"
                    >
                        Since 1985
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight"
                    >
                        Redefining <span className="serif-accent italic text-sky-200">Luxury</span> <br /> Real Estate
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-xl text-white/60 leading-relaxed"
                    >
                        Luminara Estates is more than a brokerage. We are curators of the exceptional,
                        connecting discerning individuals with properties that inspire and elevate.
                    </motion.p>
                </ParallaxSection>
            </section>

            {/* Values Grid */}
            <section className="max-w-7xl mx-auto px-6 mb-32">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: Target, title: "Our Mission", desc: "To provide an unparalleled real estate experience through technology, expertise, and personalized service." },
                        { icon: Users, title: "Our Team", desc: "A collective of industry leaders, architects, and designers dedicated to finding your perfect sanctuary." },
                        { icon: History, title: "Our Legacy", desc: "Over four decades of excellence in the global luxury market, setting standards for integrity and innovation." }
                    ].map((item, i) => (
                        <ParallaxSection key={i} offset={i % 2 === 0 ? 20 : -20}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors h-full"
                            >
                                <item.icon className="w-12 h-12 text-sky-400 mb-6" />
                                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                                <p className="text-white/50 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        </ParallaxSection>
                    ))}
                </div>
            </section>

            {/* Image Section */}
            <section className="max-w-7xl mx-auto px-6 mb-32">
                <ParallaxSection offset={-40}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative rounded-[2rem] overflow-hidden aspect-[21/9]"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
                            alt="Office"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115] via-transparent to-transparent" />
                        <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20 max-w-xl">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Global Reach, <br /> Local Expertise</h2>
                            <p className="text-white/80 text-lg">With offices in New York, London, Dubai, and Singapore, we bring the world to your doorstep.</p>
                        </div>
                    </motion.div>
                </ParallaxSection>
            </section>
        </div>
    );
};

export default AboutPage;
