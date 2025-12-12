import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const CaseStudies: React.FC = () => {
    return (
        <>
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[100px] mix-blend-screen"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center">
                {/* Hero Section */}
                <section className="relative w-full py-16 lg:py-24 text-center">
                    <div className="max-w-[1280px] w-full flex flex-col gap-6 items-center px-4">
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-primary-glow">Success Stories</span>
                        </div>
                        <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl">
                            Proven Results in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Web3 & DeFi</span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                            Explore how we've empowered blockchain innovators to scale securely, optimize performance, and dominate their markets with cutting-edge engineering.
                        </p>
                    </div>
                </section>

                {/* Case Studies Grid */}
                <section className="w-full pb-24 px-4 md:px-10 lg:px-40 max-w-[1500px]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Nebula Fi */}
                        <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(109,81,251,0.15)]">
                            <div className="h-48 w-full bg-cover bg-center relative" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYj_L-7nBshbF_17BE3QhaBzaFT7MvPgoCv2eWS0x-Lz9ksXe8gQ1wGx56D8KCI0ut8hbI7UUMcwX-D2zpccg8fXxKoSAz000BU-H29ZRxrIaJToU3y088CVG2IyPqcuHBAG0HHYLGZtCUfBJKjqcdQwtlt5iD-1f6GT6UZ6LVNk0u0bLXCGFlIQ1BRxndxQcFQPIJ-RMshPcaVO0g_pp8DqtMB5vBeSqibquOdV7UsITG9iAQssZZX2J3oPZZec8BFN8QbgI1DfPc')` }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent"></div>
                                <div className="absolute top-4 left-4">
                                    <div className="flex h-8 items-center gap-2 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 px-3">
                                        <Icon name="account_balance_wallet" className="text-primary text-[18px]" />
                                        <p className="text-white text-xs font-bold uppercase tracking-wider">DeFi</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-1 flex-col p-6 gap-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">Nebula Fi</h3>
                                    <p className="text-sm text-gray-400">Yield Optimization Protocol</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Key Result</p>
                                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">90% Reduction</p>
                                    <p className="text-sm text-gray-300">in gas fees via L2 scaling</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                    <div className="flex gap-3 mb-2">
                                        <Icon name="psychology_alt" className="text-primary text-xl" />
                                        <p className="text-sm font-semibold text-white">The Challenge</p>
                                    </div>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        Nebula Fi faced user churn due to exorbitant gas fees on Ethereum mainnet and slow transaction throughput during peak hours.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {['Solidity', 'Arbitrum', 'React'].map((tag, i) => (
                                        <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-gray-300">{tag}</span>
                                    ))}
                                </div>
                                <div className="mt-auto border-t border-white/10 pt-4 flex gap-3">
                                    <Icon name="format_quote" className="text-gray-500 text-xl rotate-180" />
                                    <p className="text-xs text-gray-400 italic">"CryptoNova's implementation of L2 scaling revolutionized our platform's usability overnight."</p>
                                </div>
                                <Link to="/casestudies/nebula-fi" className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg h-10 border border-primary text-primary hover:bg-primary hover:text-white transition-all text-sm font-bold uppercase tracking-wider group-hover:shadow-[0_0_15px_rgba(109,81,251,0.4)]">
                                    Read Case Study
                                    <Icon name="arrow_forward" className="text-[18px]" />
                                </Link>
                            </div>
                        </article>

                        {/* ArtBlock Genesis */}
                        <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(109,81,251,0.15)]">
                            <div className="h-48 w-full bg-cover bg-center relative" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA3vEWb1sF3sqIZmQz79ebAqyWE6Au9Ms7pQHH2exqcb16hd52yBexgH5itYs8KTFZ-NBlfwkUPREjm6G8KWPB7WFiT3Hbn644DiTd-7eviIJCahLuFXJow7JO8dBu9kAv9s35b0Wxek5hJu-ciF7ISnc1oYfdbHs1spXdDWfwH4Cu-zLwCyIw31pfD-6x23g_VOMdfNUhnTZGUd2rUOIlt-7zovWf6uH5sfndCB0OLEibaC4lvhk88cIokCFMmKe9CEJ2g-rq1xpVS')` }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent"></div>
                                <div className="absolute top-4 left-4">
                                    <div className="flex h-8 items-center gap-2 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 px-3">
                                        <Icon name="palette" className="text-primary text-[18px]" />
                                        <p className="text-white text-xs font-bold uppercase tracking-wider">NFT Market</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-1 flex-col p-6 gap-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">ArtBlock Genesis</h3>
                                    <p className="text-sm text-gray-400">Cross-chain NFT Aggregator</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Key Result</p>
                                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">$12M Volume</p>
                                    <p className="text-sm text-gray-300">processed in first month</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                    <div className="flex gap-3 mb-2">
                                        <Icon name="link_off" className="text-primary text-xl" />
                                        <p className="text-sm font-semibold text-white">The Challenge</p>
                                    </div>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        Limited user base due to lack of cross-chain compatibility. Users were siloed on a single chain, hurting liquidity.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {['Bridge', 'Polygon', 'GraphQL'].map((tag, i) => (
                                        <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-gray-300">{tag}</span>
                                    ))}
                                </div>
                                <div className="mt-auto border-t border-white/10 pt-4 flex gap-3">
                                    <Icon name="format_quote" className="text-gray-500 text-xl rotate-180" />
                                    <p className="text-xs text-gray-400 italic">"The multi-chain bridge integration was seamless. It opened floodgates for new collectors."</p>
                                </div>
                                <button className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg h-10 border border-primary text-primary hover:bg-primary hover:text-white transition-all text-sm font-bold uppercase tracking-wider group-hover:shadow-[0_0_15px_rgba(109,81,251,0.4)]">
                                    Read Case Study
                                    <Icon name="arrow_forward" className="text-[18px]" />
                                </button>
                            </div>
                        </article>

                        {/* Apex Alpha */}
                        <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(109,81,251,0.15)]">
                            <div className="h-48 w-full bg-cover bg-center relative" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVdHzR3d5Bkw5GE91ihkhjfmY3G09Wf6G41p_jx9C72OsNld6w9KS-5dk_7IVxnkWxAPIvpiJ7liTRCuckDFADsWGHy6DxVV0ry7DmxTPoK5XVwXSnT7HshhaHSpR3cOOhIs0kbP1CBZytHayxIQOWcy767X8MpbMDN8HknN4FTv_5Cc8bIbAvIs8zAUe0eVpmplZZ7FDqMHbKor2Cm9v81Yb9zul6GEtmcqQLmF_iw1ymPvv0Q0yoGDcAYFpkNfTG6OWMnLh0ha3t')` }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent"></div>
                                <div className="absolute top-4 left-4">
                                    <div className="flex h-8 items-center gap-2 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 px-3">
                                        <Icon name="bolt" className="text-primary text-[18px]" />
                                        <p className="text-white text-xs font-bold uppercase tracking-wider">Trading Bot</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-1 flex-col p-6 gap-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">Apex Alpha</h3>
                                    <p className="text-sm text-gray-400">High-Frequency Trading Engine</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Key Result</p>
                                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">&lt; 50ms Speed</p>
                                    <p className="text-sm text-gray-300">execution latency achieved</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                    <div className="flex gap-3 mb-2">
                                        <Icon name="timer" className="text-primary text-xl" />
                                        <p className="text-sm font-semibold text-white">The Challenge</p>
                                    </div>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        Legacy infrastructure was causing slippage and missed opportunities in volatile markets. Speed was critical.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {['Rust', 'Solana', 'WebSockets'].map((tag, i) => (
                                        <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-gray-300">{tag}</span>
                                    ))}
                                </div>
                                <div className="mt-auto border-t border-white/10 pt-4 flex gap-3">
                                    <Icon name="format_quote" className="text-gray-500 text-xl rotate-180" />
                                    <p className="text-xs text-gray-400 italic">"The Rust rewrite gave us the competitive edge we needed. Simply unbeatable speed."</p>
                                </div>
                                <button className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg h-10 border border-primary text-primary hover:bg-primary hover:text-white transition-all text-sm font-bold uppercase tracking-wider group-hover:shadow-[0_0_15px_rgba(109,81,251,0.4)]">
                                    Read Case Study
                                    <Icon name="arrow_forward" className="text-[18px]" />
                                </button>
                            </div>
                        </article>
                    </div>
                    {/* Pagination */}
                    <div className="mt-16 flex justify-center">
                        <div className="inline-flex items-center gap-2">
                            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-400 hover:border-primary hover:text-white transition-colors">
                                <Icon name="chevron_left" />
                            </button>
                            <span className="text-sm font-medium text-white px-4">Page 1 of 3</span>
                            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-400 hover:border-primary hover:text-white transition-colors">
                                <Icon name="chevron_right" />
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default CaseStudies;