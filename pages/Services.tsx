import React from 'react';
import Icon from '../components/Icon';

const services = [
    {
        icon: 'psychology',
        title: 'Web3 Consulting',
        desc: 'Strategic guidance for navigating the decentralized transition with confidence.',
        features: ['Tokenomics Design', 'Regulatory Compliance', 'Go-to-Market Strategy']
    },
    {
        icon: 'deployed_code',
        title: 'Blockchain Dev',
        desc: 'Scalable Layer-1 and Layer-2 solutions built for enterprise performance.',
        features: ['Custom Consensus', 'Cross-chain Bridges', 'Private Chain Setup']
    },
    {
        icon: 'verified_user',
        title: 'Smart Contract Audits',
        desc: 'Institutional-grade security verification to protect your assets and users.',
        features: ['Vulnerability Assessment', 'Gas Optimization', 'Automated Testing']
    },
    {
        icon: 'currency_exchange',
        title: 'DeFi Architecture',
        desc: 'Next-gen financial primitives empowering decentralized economies.',
        features: ['Liquidity Pools', 'Yield Farming Strategies', 'Governance Systems']
    },
    {
        icon: 'token',
        title: 'NFT Integration',
        desc: 'Seamless digital asset ecosystems for creators and collectors.',
        features: ['Minting Engines', 'Royalty Standards', 'Multi-wallet Support']
    },
    {
        icon: 'candlestick_chart',
        title: 'Trading API Tools',
        desc: 'High-frequency data infrastructure for advanced algorithmic trading.',
        features: ['Real-time Feeds', 'Historical Data', 'Low-latency Execution']
    },
];

const Services: React.FC = () => {
  return (
    <div className="flex flex-col items-center w-full pb-20">
        {/* Hero Header */}
        <section className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs font-medium text-primary tracking-wide uppercase">Elite Blockchain Solutions</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-6 max-w-4xl leading-[1.1]">
                Architecting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-500">Future of Web3</span>
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl leading-relaxed mb-8">
                We build secure, scalable, and innovative decentralized solutions for the next generation of finance. Explore our comprehensive suite of services.
            </p>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent max-w-lg"></div>
        </section>

        {/* Services Grid */}
        <section className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                {services.map((service, idx) => (
                    <div key={idx} className="glass-panel rounded-2xl p-8 flex flex-col gap-6 relative group overflow-hidden transition-all duration-300 hover:bg-card-bg hover:shadow-neon-glow hover:-translate-y-2">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] -mr-16 -mt-16 transition-opacity group-hover:opacity-100"></div>
                        <div className="size-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(109,81,251,0.15)]">
                            <Icon name={service.icon} className="text-3xl" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-white text-2xl font-bold group-hover:text-primary transition-colors">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                        </div>
                        <div className="mt-auto pt-4 border-t border-white/5">
                            <ul className="flex flex-col gap-3">
                                {service.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                                        <Icon name="check_circle" className="text-primary text-lg mt-0.5" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                            <Icon name="arrow_forward" className="text-primary" />
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Bottom CTA */}
        <section className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10">
            <div className="rounded-3xl relative overflow-hidden bg-primary p-10 md:p-16 text-center shadow-[0_0_40px_rgba(109,81,251,0.3)]">
                <div 
                    className="absolute top-0 left-0 w-full h-full opacity-30 mix-blend-overlay pointer-events-none" 
                    style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDZ5jbfWOfWRDOsA1rDi0-s0zryqn6deUoi6Jtk_84GysUVVA1ettJh3jZDD2b6nv_7860uJyAJvQS9tm5grXvhvB81PvGvpMGxLz4kCRTMHKCS9OI2OjBoAGNsZqigen5PFJj4xJ3Jd7BI5Sv7n50n80BjAKDaJsrnYreF95iA2gaxGxXFUiloK4wUsM9CKSUc3bbZ6KK509NrRYjGa5BosksibqC5iEmbjE5yerlg4APMHihmvQisYF1KIStqyyySbzZLrd9O8DOD')` }}
                ></div>
                <div className="relative z-10 flex flex-col items-center gap-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-white max-w-2xl">Ready to transform your business with Web3?</h2>
                    <p className="text-white/90 text-lg max-w-xl">Join the revolution with CryptoNova Labs. Let's build the decentralized future together.</p>
                    <div className="flex flex-wrap gap-4 justify-center mt-4">
                        <button className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg">Schedule Consultation</button>
                        <button className="px-8 py-3 bg-primary-dark/30 text-white border border-white/20 font-bold rounded-lg hover:bg-primary-dark/50 transition-colors backdrop-blur-sm">View Documentation</button>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
};

export default Services;