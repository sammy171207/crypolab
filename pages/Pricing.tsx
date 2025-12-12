import React, { useState } from 'react';
import Icon from '../components/Icon';

const Pricing: React.FC = () => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="flex flex-col items-center justify-start py-16 px-4 sm:px-6">
      {/* Page Heading & Toggle */}
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-6 relative z-10 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-gray-400">
            Unlock the Future of Finance
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Choose Your Edge in the Crypto Market. Scalable solutions for traders, developers, and enterprises.
        </p>
        
        {/* Toggle Switch */}
        <div className="inline-flex items-center p-1 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm mt-8">
            <label className="cursor-pointer relative px-6 py-2.5 rounded-lg transition-all duration-300">
                <input 
                    type="radio" 
                    name="billing" 
                    value="monthly" 
                    checked={billing === 'monthly'} 
                    onChange={() => setBilling('monthly')}
                    className="peer sr-only" 
                />
                <span className="text-gray-400 font-medium peer-checked:text-white relative z-10">Monthly</span>
                <div className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 peer-checked:opacity-100 transition-opacity border border-primary/30"></div>
            </label>
            <label className="cursor-pointer relative px-6 py-2.5 rounded-lg transition-all duration-300">
                 <input 
                    type="radio" 
                    name="billing" 
                    value="yearly" 
                    checked={billing === 'yearly'} 
                    onChange={() => setBilling('yearly')}
                    className="peer sr-only" 
                />
                <span className="text-gray-400 font-medium peer-checked:text-white relative z-10 flex items-center gap-2">
                    Yearly
                    <span className="text-[10px] uppercase font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20">Save 20%</span>
                </span>
                <div className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 peer-checked:opacity-100 transition-opacity border border-primary/30"></div>
            </label>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto w-full relative z-10">
        {/* Starter Plan */}
        <div className="glass-panel rounded-2xl p-8 flex flex-col gap-6 hover:scale-[1.02] transition-transform duration-300 group">
            <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-200">Starter</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-white">$0</span>
                    <span className="text-gray-400">/mo</span>
                </div>
                <p className="text-sm text-gray-500 font-light">Perfect for crypto enthusiasts starting their journey.</p>
            </div>
            <button className="w-full h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all flex items-center justify-center gap-2 group-hover:border-primary/50 group-hover:text-primary">
                Start Building
                <Icon name="arrow_forward" className="text-lg" />
            </button>
            <div className="space-y-4 pt-4 border-t border-white/5">
                {[
                    { icon: 'candlestick_chart', text: 'Basic Trading Tools', active: true },
                    { icon: 'query_stats', text: 'Real-time Market Data', active: true },
                    { icon: 'forum', text: 'Community Support', active: true },
                    { icon: 'check_indeterminate_small', text: 'Advanced Signals (Locked)', active: false },
                ].map((feature, i) => (
                    <div key={i} className={`flex items-start gap-3 text-sm ${feature.active ? 'text-gray-300' : 'text-gray-500'}`}>
                         <Icon name={feature.icon} className={`text-xl ${feature.active ? 'text-primary' : ''}`} />
                        <span>{feature.text}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Pro Trader Plan */}
        <div className="rounded-2xl p-8 flex flex-col gap-6 relative md:-mt-4 md:mb-4 shadow-[0_0_20px_rgba(109,81,251,0.5)] hover:shadow-[0_0_30px_rgba(109,81,251,0.7)] hover:scale-[1.02] transition-transform duration-300 ring-1 ring-primary/50 bg-[#1d1835]/60 backdrop-blur-xl border border-primary/40">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                Most Popular
            </div>
            <div className="space-y-2 mt-2">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    Pro Trader
                    <Icon name="bolt" className="text-primary animate-pulse" />
                </h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-white">${billing === 'yearly' ? '39' : '49'}</span>
                    <span className="text-gray-300">/mo</span>
                </div>
                <p className="text-sm text-gray-300 font-light">Advanced tools for serious traders seeking an edge.</p>
            </div>
            <button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-neon transition-all flex items-center justify-center gap-2 transform active:scale-95">
                Go Pro
                <Icon name="rocket_launch" className="text-lg" />
            </button>
            <div className="space-y-4 pt-4 border-t border-primary/20">
                 {[
                    { icon: 'psychology', text: 'AI-Driven Signals' },
                    { icon: 'smart_toy', text: 'Arbitrage Bots' },
                    { icon: 'verified_user', text: 'Priority Smart Contract Audits' },
                    { icon: 'speed', text: 'Zero-Latency Execution' },
                ].map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-white font-medium">
                         <Icon name={feature.icon} className="text-xl text-primary" />
                        <span>{feature.text}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Enterprise Plan */}
         <div className="glass-panel rounded-2xl p-8 flex flex-col gap-6 hover:scale-[1.02] transition-transform duration-300 group">
            <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-200">Enterprise</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-white">Custom</span>
                </div>
                <p className="text-sm text-gray-500 font-light">Full-scale blockchain solutions for organizations.</p>
            </div>
            <button className="w-full h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold transition-all flex items-center justify-center gap-2 group-hover:border-primary/50 group-hover:text-primary">
                Contact Sales
                <Icon name="mail" className="text-lg" />
            </button>
            <div className="space-y-4 pt-4 border-t border-white/5">
                {[
                    { icon: 'domain', text: 'White-label DEX Solutions' },
                    { icon: 'token', text: 'Custom Tokenomics Strategy' },
                    { icon: 'support_agent', text: 'Dedicated Account Manager' },
                    { icon: 'api', text: 'Unlimited API Access' },
                ].map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                         <Icon name={feature.icon} className="text-xl text-primary" />
                        <span>{feature.text}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>

       {/* Trust Indicator */}
        <div className="mt-20 flex flex-col items-center gap-6 opacity-60 relative z-10">
            <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Trusted by Innovative Teams</p>
            <div className="flex gap-8 items-center flex-wrap justify-center grayscale hover:grayscale-0 transition-all duration-500">
                 {[
                    { name: 'Prism', icon: 'change_history' },
                    { name: 'ChainLink', icon: 'polymer' },
                    { name: 'Nebula', icon: 'blur_on' },
                    { name: 'InfinityFi', icon: 'all_inclusive' },
                ].map((brand, i) => (
                    <div key={i} className="flex items-center gap-2 text-white">
                        <Icon name={brand.icon} className="text-3xl" />
                        <span className="font-bold text-lg">{brand.name}</span>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default Pricing;