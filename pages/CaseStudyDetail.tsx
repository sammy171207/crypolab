import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const CaseStudyDetail: React.FC = () => {
    return (
        <div className="min-h-screen bg-background-dark pt-10 pb-20 px-6 font-display">
            {/* Nav Back */}
            <div className="max-w-7xl mx-auto mb-8">
                <Link to="/casestudies" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <Icon name="arrow_back" className="text-sm" />
                    Back to Case Studies
                </Link>
            </div>

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <div className="flex gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider">DeFi Protocol</span>
                        <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-gray-300 text-xs font-bold">2023</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Nebula Fi</h1>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed">
                        Scaling a next-generation yield optimization protocol to <span className="text-white font-bold">$500M TVL</span> with Layer-2 infrastructure.
                    </p>
                </div>

                {/* Hero Image */}
                <div className="w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden relative mb-20 group">
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYj_L-7nBshbF_17BE3QhaBzaFT7MvPgoCv2eWS0x-Lz9ksXe8gQ1wGx56D8KCI0ut8hbI7UUMcwX-D2zpccg8fXxKoSAz000BU-H29ZRxrIaJToU3y088CVG2IyPqcuHBAG0HHYLGZtCUfBJKjqcdQwtlt5iD-1f6GT6UZ6LVNk0u0bLXCGFlIQ1BRxndxQcFQPIJ-RMshPcaVO0g_pp8DqtMB5vBeSqibquOdV7UsITG9iAQssZZX2J3oPZZec8BFN8QbgI1DfPc')` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                    <div className="absolute bottom-10 left-10">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Client</p>
                        <p className="text-2xl font-bold text-white">Nebula Finance</p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-16">
                    {/* Left Column (Content) */}
                    <div className="lg:col-span-2 space-y-16">

                        <section>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-8 bg-primary"></div>
                                <h3 className="text-xl font-bold text-white uppercase tracking-wider">The Challenge</h3>
                            </div>
                            <p className="text-gray-400 leading-relaxed text-lg mb-6">
                                Nebula Fi launched with a revolutionary yield farming algorithm on the Ethereum mainnet. While the protocol's mechanics were sound, the platform faced a critical bottleneck:
                                <span className="text-white font-bold"> exorbitant gas fees</span>.
                            </p>
                            <p className="text-gray-400 leading-relaxed text-lg mb-6">
                                During peak network congestion, simple deposit and withdrawal transactions cost users upwards of $150. This pricing structure effectively alienated retail investors, restricting the platform's user base to "whales" only. Consequently, user churn rate spiked to 45%, and liquidity growth stagnated despite high APY offerings.
                            </p>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                The client needed a scalable solution that preserved security while drastically lowering the barrier to entry for the average DeFi user.
                            </p>
                        </section>

                        <section>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-px w-8 bg-primary"></div>
                                <h3 className="text-xl font-bold text-white uppercase tracking-wider">The Solution</h3>
                            </div>
                            <p className="text-gray-400 leading-relaxed text-lg mb-8">
                                CryptoNova Labs conducted a comprehensive audit of the existing smart contract architecture and proposed a strategic migration to Arbitrum One, a leading Layer 2 scaling solution using Optimistic Rollups.
                            </p>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-[#1A1625] p-6 rounded-xl border border-white/5">
                                    <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
                                        <Icon name="rocket_launch" />
                                    </div>
                                    <h4 className="text-white font-bold mb-2">Layer 2 Migration</h4>
                                    <p className="text-sm text-gray-400">Refactoring Solidity contracts for Arbitrum VM (AVM) compatibility.</p>
                                </div>
                                <div className="bg-[#1A1625] p-6 rounded-xl border border-white/5">
                                    <div className="size-10 rounded-lg bg-accent-pink/20 flex items-center justify-center text-accent-pink mb-4">
                                        <Icon name="verified_user" />
                                    </div>
                                    <h4 className="text-white font-bold mb-2">Security & Auditing</h4>
                                    <p className="text-sm text-gray-400">Rigorous unit testing ensuring 100% fund safety during bridging.</p>
                                </div>
                                <div className="bg-[#1A1625] p-6 rounded-xl border border-white/5">
                                    <div className="size-10 rounded-lg bg-blue-400/20 flex items-center justify-center text-blue-400 mb-4">
                                        <Icon name="swap_horiz" />
                                    </div>
                                    <h4 className="text-white font-bold mb-2">UX Overhaul</h4>
                                    <p className="text-sm text-gray-400">Built a fiat-on-ramp widget directly on L2 to bypass Mainnet fees.</p>
                                </div>
                            </div>
                        </section>

                        {/* Testimonial */}
                        <div className="bg-[#1A1625] p-8 md:p-12 rounded-2xl border border-white/10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-10">
                                <Icon name="format_quote" className="text-9xl text-white" />
                            </div>
                            <p className="text-xl md:text-2xl italic text-gray-300 relative z-10 mb-8 leading-relaxed">
                                "CryptoNova's implementation of L2 scaling revolutionized our platform's usability overnight. We went from seeing users complain about fees daily to onboarding thousands of new wallets seamlessly. Their engineering team is simply world-class."
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">A</div>
                                <div>
                                    <p className="text-white font-bold">Alex Chen</p>
                                    <p className="text-sm text-primary">CTO, Nebula Fi</p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Column (Stats) */}
                    <div className="space-y-8">
                        <div className="bg-[#1A1625] rounded-2xl p-8 border border-white/10 sticky top-24">
                            <h4 className="text-white font-bold mb-8 flex items-center gap-2">
                                <Icon name="insert_chart" className="text-primary" /> Key Results
                            </h4>

                            <div className="space-y-8 divide-y divide-white/10">
                                <div className="pt-2">
                                    <p className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent-pink mb-1">90%</p>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Reduction in Gas Fees</p>
                                </div>
                                <div className="pt-8">
                                    <p className="text-5xl font-bold text-white mb-1">20x</p>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Faster Transactions</p>
                                </div>
                                <div className="pt-8">
                                    <p className="text-5xl font-bold text-white mb-1">$500M+</p>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">TVL Achieved</p>
                                </div>
                            </div>

                            <div className="mt-12">
                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Technologies Used</h4>
                                <div className="flex flex-wrap gap-2">
                                    {['Solidity', 'Arbitrum', 'React.js', 'Hardhat', 'Ethers.js', 'The Graph'].map(tech => (
                                        <span key={tech} className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:text-white transition-colors cursor-default">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Call to Action Box */}
                        <div className="bg-gradient-to-br from-[#1A1625] to-[#120F23] rounded-2xl p-8 border border-white/10 text-center">
                            <h4 className="text-white font-bold mb-3">Have a similar challenge?</h4>
                            <p className="text-sm text-gray-400 mb-6">Let's discuss how we can optimize your blockchain infrastructure.</p>
                            <Link to="/contact" className="w-full flex items-center justify-center h-12 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold shadow-lg transition-all">
                                Book a Consultation
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Pagination Footer */}
                <div className="mt-20 border-t border-white/10 pt-10 flex justify-between items-center text-sm">
                    <div className="text-left group cursor-pointer">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1 group-hover:text-primary transition-colors">Previous Project</p>
                        <p className="text-white font-bold text-lg">Apex Alpha Tools</p>
                    </div>
                    <Link to="/casestudies" className="size-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                        <Icon name="grid_view" className="text-white" />
                    </Link>
                    <div className="text-right group cursor-pointer">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1 group-hover:text-primary transition-colors">Next Project</p>
                        <p className="text-white font-bold text-lg">ArtBlock Genesis</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CaseStudyDetail;
