import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-background-dark">
            <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
            {/* Large abstract glow */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-pink/10 rounded-full blur-[100px] mix-blend-screen"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 max-w-2xl animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-sm">
                    <span className="size-2 rounded-full bg-accent-pink animate-pulse"></span>
                    <span className="text-xs font-medium tracking-wide text-gray-300 uppercase">Next-Gen Web3 Solutions</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                    Architecting the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B084FF] to-[#FF4DDE]">Future of DeFi</span>
                </h1>
                <p className="text-lg text-gray-400 font-normal leading-relaxed max-w-lg">
                    CryptoNova Labs delivers enterprise-grade blockchain development, smart contract audits, and Web3 consulting for the next generation of digital assets.
                </p>
                <div className="flex flex-wrap gap-4 mt-2">
                    <Link to="/contact" className="h-12 px-8 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold text-base transition-all shadow-[0_0_20px_rgba(109,81,251,0.4)] hover:shadow-[0_0_30px_rgba(109,81,251,0.6)] flex items-center gap-2">
                        Get Started
                        <Icon name="arrow_forward" className="text-lg" />
                    </Link>
                    <Link to="/services" className="h-12 px-8 rounded-lg bg-transparent border border-white/20 hover:bg-white/5 text-white font-bold text-base transition-all flex items-center gap-2 backdrop-blur-sm">
                        Explore Solutions
                        <Icon name="rocket_launch" className="text-lg" />
                    </Link>
                </div>
                
                {/* Trust Indicators */}
                <div className="mt-8 flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex -space-x-2">
                        {[
                            "https://lh3.googleusercontent.com/aida-public/AB6AXuBUQ4Ke8FH_PKIxSVmCjHyGxNu7I-NLyzx1DRnkYf1ZcaIGuB5to2APaRMEYEm5v81XkykTA4K5BqMprm6yTvBQRG2ZZ6uYqzyseutxLWxYzwy6Ruy4Da8ffEGCdeY8cw3nN6iggnHCfFUM39XMYpEiSF9SiRXybI0JhGMizwCjrga-UA3i-sEIxXA9hLUmz9tjkXMKBoeJn50CGYiRLJZXjaSBcJ9zD1ptJPInUYykOl9O4dawvPVQU3CoLLn4rPzEs826ODGVg9Nb",
                            "https://lh3.googleusercontent.com/aida-public/AB6AXuDYhV-u17H-gkYrfNsLUCfq8gunSVGLAcSuG8ZSiWfbmDnr3GHzyZ361WSg6P8oSCqzwrHuvXpR014rNI-kjGg5optLou4VEzF_0LSKSIRqENQtWsopnqJZpb4LlgvkrxBn-w-1nD_0i9dFkCkV_V4m6Ao-AnzgaetPVhAMB8-qVfAAJ5ddRGATp5SKYkfTvVIcaYV5fuxJH3fUJNZ0b2O1tdifvPbOYzMR-8QMrruvXShO0HfZvll7bkyuTPWxAOBRtYmF02OfJ6HL",
                            "https://lh3.googleusercontent.com/aida-public/AB6AXuDfPVbhmn4FsM3GfJhkIeo1KPdw-Jmz77VMIAzO5v8T6jBnyOvGBds8mLHdLG6gmbA-_k1WQQLwut-nuY4NAlYQ0MrePENwYGzv5j-21goG-vHaH7LedQbcyOgdUANE611uUDL9iQX1KMFJE0lTWEjTt5zXYK7WIb21guuGRapc8jNhP5U2AWlrsCjDp7MEi4lTXiTz9Ax9NtXAApTzk3hW_V1c520VfCxPLpYbrlYRUcpdhZ-fGtHJEFNvSYNmwDb8CCjAnUh98HGK"
                        ].map((src, i) => (
                             <img key={i} src={src} alt="User" className="size-8 rounded-full border-2 border-background-dark bg-gray-700 object-cover" />
                        ))}
                    </div>
                    <span>Trusted by 500+ Protocols</span>
                </div>
            </div>

            {/* Hero Visual */}
            <div className="relative hidden lg:block h-[600px] w-full animate-float">
                <div 
                  className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCtigI6Ovm_TEg0dvdLsHkbqA0XVCMyl5gNUEjVF_O0ATemN6jSrl5hXtLHbfvsthslrKlmueObcaih6cCOFsud1dsGx4kPv6qn2HtPektwhbV04NeJ6Df226AxCoQu5vn8iVTvGLlgMJ7Qp8Az_rZdO2vHfMoNcU6MeowEJSJ09uQShTiagnUwPjlXwZdQV5QaZnb0ocfC63JgYaiYDNTzuDWz3g29W1N7yJ2HCqQhjsji_Mxa4uWX6wVA5t_UYmJQ2rQAoGx2t5Jq")` }}
                ></div>
                
                {/* Floating Card */}
                <div className="absolute bottom-10 -left-10 glass-panel p-6 rounded-xl max-w-xs animate-float-delayed">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-green-500/20 text-green-400">
                            <Icon name="verified_user" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Audit Status</p>
                            <p className="text-sm font-bold text-white">Secure & Optimized</p>
                        </div>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5 mb-1">
                        <div className="bg-green-400 h-1.5 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400">
                        <span>Score</span>
                        <span>98/100</span>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Partners Strip */}
      <div className="w-full border-y border-white/5 bg-black/20 backdrop-blur-sm py-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-sm text-gray-500 mb-6 font-medium uppercase tracking-widest">Powering the ecosystem</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2 text-xl font-bold text-white"><Icon name="currency_bitcoin" className="text-3xl" /> BTC Core</div>
                <div className="flex items-center gap-2 text-xl font-bold text-white"><Icon name="hexagon" className="text-3xl" /> ChainLink</div>
                <div className="flex items-center gap-2 text-xl font-bold text-white"><Icon name="polyline" className="text-3xl" /> Polygon</div>
                <div className="flex items-center gap-2 text-xl font-bold text-white"><Icon name="layers" className="text-3xl" /> Solana</div>
                <div className="flex items-center gap-2 text-xl font-bold text-white"><Icon name="hub" className="text-3xl" /> Cosmos</div>
            </div>
        </div>
      </div>

      {/* Why CryptoNova */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-16 items-start">
                {/* Text Content */}
                <div className="flex-1 sticky top-24">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Why <span className="text-primary">CryptoNova?</span></h2>
                    <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                        In a landscape defined by volatility, we provide the stability of enterprise-grade engineering. Our mission is to accelerate the transition to Web3 by building secure, scalable, and intuitive decentralized applications.
                    </p>
                    <div className="space-y-6">
                        {[
                            { icon: 'security', title: 'Uncompromised Security', desc: 'Our rigorous audit methodologies have secured over $2B in digital assets across multiple chains.', color: 'text-primary', bg: 'bg-primary/20', border: 'border-primary/30' },
                            { icon: 'lightbulb', title: 'Pioneering Innovation', desc: 'From novel AMM algorithms to custom NFT standards, we push the boundaries of what\'s possible on-chain.', color: 'text-accent-pink', bg: 'bg-accent-pink/20', border: 'border-accent-pink/30' },
                            { icon: 'speed', title: 'Rapid Deployment', desc: 'Modular architecture allows us to move from whitepaper to mainnet faster than the competition.', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-4">
                                <div className={`mt-1 size-10 rounded-lg flex items-center justify-center border ${item.bg} ${item.color} ${item.border}`}>
                                    <Icon name={item.icon} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="flex-1 grid gap-6">
                     <div className="glass-panel p-8 rounded-2xl group hover:bg-white/5 transition-all duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <Icon name="code_blocks" className="text-4xl text-primary group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-mono text-gray-500 border border-white/10 px-2 py-1 rounded">CORE SERVICE</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">Smart Contract Development</h3>
                        <p className="text-gray-400 mb-6">Robust Solidity and Rust contracts designed for gas efficiency and security.</p>
                        <div className="h-[100px] w-full rounded-lg bg-black/40 bg-cover bg-center overflow-hidden relative" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBGCiLBneWXl2y3pTruYAJwSPUzwy7IkCDsfs4jToZwKHP7pi-e5pFO-avHEsFCG9IKbOp2C7ZoJLY220Wl3o1SSz32YTQ-ane128MXhAjNAtR4779MMvpNjljyOu_eQKAw1bKBISdVaKV7H9c78iVObykHaFmffBzD4Xk67vIzf1UCBBrwDfY4yV5TAu-SOjNFzKDQbGiAOKncziYyX7uzRuHHNpQMAAwnlzdYM70D-srjpteMy-0AnxYXJAfUq45woZOTWNO_p4T3')` }}>
                            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                        </div>
                    </div>

                    <div className="glass-panel p-8 rounded-2xl group hover:bg-white/5 transition-all duration-300 transform md:translate-x-8 border-l-4 border-l-accent-pink">
                        <div className="flex justify-between items-start mb-4">
                            <Icon name="search_check" className="text-4xl text-accent-pink group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-mono text-gray-500 border border-white/10 px-2 py-1 rounded">AUDIT</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">Security Audits</h3>
                        <p className="text-gray-400">Comprehensive line-by-line analysis to identify vulnerabilities before deployment.</p>
                    </div>

                     <div className="glass-panel p-8 rounded-2xl group hover:bg-white/5 transition-all duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <Icon name="token" className="text-4xl text-blue-400 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-mono text-gray-500 border border-white/10 px-2 py-1 rounded">DEFI</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">Tokenomics Consulting</h3>
                        <p className="text-gray-400">Mathematical modeling to ensure sustainable economic models for your protocol.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Audits Completed', value: '500', suffix: '+', color: 'text-primary', border: 'border-t-primary/50' },
                    { label: 'Issue Detection', value: '98', suffix: '%', color: 'text-accent-pink', border: 'border-t-accent-pink/50' },
                    { label: 'Capital Secured', value: '$2B', suffix: '+', color: 'text-blue-400', border: 'border-t-blue-400/50' },
                    { label: 'Client Satisfaction', value: '100', suffix: '%', color: 'text-purple-400', border: 'border-t-purple-400/50' },
                ].map((stat, i) => (
                    <div key={i} className={`glass-panel p-8 rounded-xl text-center border-t ${stat.border} hover:translate-y-[-5px] transition-transform duration-300`}>
                        <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">{stat.label}</p>
                        <p className="text-4xl lg:text-5xl font-bold text-white">{stat.value}<span className={stat.color}>{stat.suffix}</span></p>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </>
  );
};

export default Home;