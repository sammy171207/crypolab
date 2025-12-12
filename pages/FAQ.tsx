import React, { useState } from 'react';
import Icon from '../components/Icon';

const FAQ: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [openQuestionIndex, setOpenQuestionIndex] = useState<number | null>(0);

    const categories = [
        { name: 'All', icon: 'star' },
        { name: 'Security', icon: 'security' },
        { name: 'DeFi', icon: 'currency_bitcoin' },
        { name: 'Audits', icon: 'verified' },
        { name: 'NFTs', icon: 'image' },
    ];

    const faqs = [
        {
            question: "How does CryptoNova ensure the security of smart contracts?",
            answer: "We employ a rigorous multi-stage auditing process that combines automated vulnerability scanning (Slither, MythX) with manual code reviews by senior blockchain security engineers. Our protocols adhere to industry standards (SWC Registry) to prevent reentrancy attacks, overflow errors, and logic flaws before mainnet deployment.",
            category: "Security"
        },
        {
            question: "Can you integrate DeFi solutions into existing Web2 platforms?",
            answer: "Yes, we specialize in bridging Web2 and Web3. We provide APIs and SDKs that allow seamless integration of DeFi functionalities like staking, swapping, and wallet connection into traditional web applications.",
            category: "DeFi"
        },
        {
            question: "What is the typical cost structure for a custom blockchain dApp?",
            answer: "Costs vary depending on complexity, features, and the blockchain network. We offer flexible engagement models including fixed-price projects and time-and-materials. Contact us for a detailed quote based on your specific requirements.",
            category: "All"
        },
        {
            question: "How long does a full smart contract audit take?",
            answer: "A standard audit typically takes 1-3 weeks, depending on the codebase size and complexity. Expedited options are available for urgent deployments.",
            category: "Audits"
        },
        {
            question: "Do you offer API access for your crypto trading tools?",
            answer: "Yes, our trading tools come with comprehensive REST and WebSocket APIs, customized rate limits, and dedicated support for institutional clients.",
            category: "DeFi"
        },
        {
            question: "Do you support multi-chain NFT minting?",
            answer: "Absolutely. We support NFT minting and bridging across Ethereum, Polygon, Solana, and Binance Smart Chain, ensuring maximum reach for your digital assets.",
            category: "NFTs"
        }
    ];

    // Filter FAQs based on active category
    const filteredFaqs = activeCategory === 'All'
        ? faqs
        : faqs.filter(faq => faq.category === activeCategory || faq.category === 'All');
    // Note: In a real app, 'All' category items might be generic or we just show everything. 
    // The image implies mapped categories. I will just filter by the category label if it matches, or show all if 'All'.
    // Adjusted logic:
    // If All, show all. If specific, show matches.

    const bgGridPattern = {
        backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
    };

    return (
        <div className="min-h-screen bg-background-dark pt-10 pb-20 px-6">
            {/* Hero Section */}
            <div className="max-w-4xl mx-auto text-center mb-16 relative">
                {/* Background Glow/Pattern */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="absolute inset-0 pointer-events-none" style={bgGridPattern}></div>

                <h1 className="relative text-4xl md:text-5xl font-bold text-white mb-6 font-display">
                    Frequently Asked Questions
                </h1>
                <p className="relative text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                    Everything you need to know about our blockchain solutions, security protocols, smart contracts, and development timelines.
                </p>

                {/* Search Bar */}
                <div className="relative max-w-xl mx-auto">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Icon name="search" className="text-gray-500 text-xl" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search for answers..."
                        className="w-full h-14 pl-12 pr-32 bg-[#1A1625] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-lg"
                    />
                    <button className="absolute right-2 top-2 h-10 px-6 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors">
                        Search
                    </button>
                </div>
            </div>

            {/* Categories */}
            <div className="max-w-4xl mx-auto mb-12 flex flex-wrap justify-center gap-4">
                {categories.map((cat) => (
                    <button
                        key={cat.name}
                        onClick={() => setActiveCategory(cat.name)}
                        className={`h-10 px-6 rounded-full flex items-center gap-2 border transition-all duration-300 ${activeCategory === cat.name
                                ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(109,81,251,0.4)]'
                                : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        <Icon name={cat.icon} className="text-lg" />
                        <span className="font-medium text-sm">{cat.name}</span>
                    </button>
                ))}
            </div>

            {/* FAQ Accordion */}
            <div className="max-w-4xl mx-auto space-y-4">
                {filteredFaqs.map((faq, index) => {
                    const isOpen = openQuestionIndex === index;
                    return (
                        <div
                            key={index}
                            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                                    ? 'bg-[#1A1625]/80 border-primary/30 shadow-[0_0_20px_rgba(109,81,251,0.1)]'
                                    : 'bg-white/5 border-white/5 hover:bg-white/8'
                                }`}
                        >
                            <button
                                onClick={() => setOpenQuestionIndex(isOpen ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className={`font-bold text-lg md:text-xl font-display ${isOpen ? 'text-white' : 'text-gray-200'}`}>
                                    {faq.question}
                                </span>
                                <div className={`size-8 rounded-full flex items-center justify-center bg-white/5 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-primary text-white' : 'text-gray-400'}`}>
                                    <Icon name="expand_more" className="text-xl" />
                                </div>
                            </button>

                            <div
                                className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* CTA Section */}
            <div className="max-w-4xl mx-auto mt-20">
                <div className="relative rounded-3xl overflow-hidden p-10 md:p-14 text-center border border-white/10 bg-[#1A1625]">
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent"></div>

                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold text-white mb-4 font-display">Still have questions?</h2>
                        <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                            Can't find the answer you're looking for? Join our community of developers or reach out to our dedicated support team directly.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button className="h-12 px-8 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold flex items-center gap-2 transition-all shadow-lg hover:-translate-y-1">
                                <Icon name="chat" className="text-lg" />
                                Contact Support
                            </button>
                            <button className="h-12 px-8 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold flex items-center gap-2 transition-all border border-white/10 hover:-translate-y-1">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z" />
                                </svg>
                                Join Discord
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
