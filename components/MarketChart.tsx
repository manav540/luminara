import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from './UI/Card';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

const MarketChart: React.FC = () => {
  return (
    <section className="py-12 bg-[#0b0c0f]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="order-2 lg:order-1 h-80 w-full">
              <Card className="h-full w-full p-6 bg-white/5 border-white/10">
                <h3 className="text-white text-lg font-semibold mb-6">Market Value Trends</h3>
                <ResponsiveContainer width="100%" height="80%">
                  <AreaChart
                    data={data}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 12}} axisLine={false} tickLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.3)" tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1a1d24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#8884d8" fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>
           </div>
           <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl font-bold text-white">Data-Driven <span className="serif-accent italic text-white/70">Insights</span></h2>
              <p className="text-white/50 leading-relaxed">
                Make informed decisions with our real-time market analysis tools. We track value appreciation, neighborhood trends, and investment potential to ensure your portfolio grows.
              </p>
              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <h4 className="text-2xl font-bold text-white">+12.5%</h4>
                    <p className="text-sm text-white/40">Avg. Annual Growth</p>
                 </div>
                 <div>
                    <h4 className="text-2xl font-bold text-white">24 Days</h4>
                    <p className="text-sm text-white/40">Avg. Time on Market</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default MarketChart;