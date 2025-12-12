import React from 'react';
import Icon from '../components/Icon';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 max-w-[1280px]">
        {/* Page Heading */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4 animate-fade-in-up">
             <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider">
                24/7 Global Support
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-purple-300">
                Ready to Build the <br/><span className="text-primary text-glow">Web3 Future?</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl font-light">
                Whether you need a smart contract audit, DeFi development, or strategic consulting, our team is ready to deploy.
            </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
             {/* Contact Form Section */}
            <div className="lg:col-span-7 w-full">
                <div className="glass-panel p-6 md:p-8 rounded-xl relative overflow-hidden group">
                     {/* Decorative gradient inside card */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px] group-hover:bg-primary/30 transition-all duration-700"></div>
                     <form className="flex flex-col gap-6 relative z-10">
                         {/* Name & Email Row */}
                        <div className="flex flex-col md:flex-row gap-6">
                            <label className="flex flex-col flex-1 gap-2 group/input">
                                <span className="text-gray-300 text-sm font-medium group-hover/input:text-primary transition-colors">Full Name</span>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                                        <Icon name="person" className="text-lg" />
                                    </div>
                                    <input className="w-full bg-surface-dark border border-border-dark text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-600 focus:shadow-[0_0_15px_rgba(109,81,251,0.3)]" placeholder="Satoshi Nakamoto" type="text"/>
                                </div>
                            </label>
                            <label className="flex flex-col flex-1 gap-2 group/input">
                                <span className="text-gray-300 text-sm font-medium group-hover/input:text-primary transition-colors">Email Address</span>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                                        <Icon name="mail" className="text-lg" />
                                    </div>
                                    <input className="w-full bg-surface-dark border border-border-dark text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-600 focus:shadow-[0_0_15px_rgba(109,81,251,0.3)]" placeholder="hello@company.com" type="email"/>
                                </div>
                            </label>
                        </div>

                         {/* Company & Service Row */}
                        <div className="flex flex-col md:flex-row gap-6">
                            <label className="flex flex-col flex-1 gap-2 group/input">
                                <span className="text-gray-300 text-sm font-medium group-hover/input:text-primary transition-colors">Company (Optional)</span>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                                        <Icon name="business" className="text-lg" />
                                    </div>
                                    <input className="w-full bg-surface-dark border border-border-dark text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-600 focus:shadow-[0_0_15px_rgba(109,81,251,0.3)]" placeholder="CryptoNova Inc." type="text"/>
                                </div>
                            </label>
                            <label className="flex flex-col flex-1 gap-2 group/input">
                                <span className="text-gray-300 text-sm font-medium group-hover/input:text-primary transition-colors">Service Interest</span>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                                        <Icon name="category" className="text-lg" />
                                    </div>
                                    <select className="w-full bg-surface-dark border border-border-dark text-white rounded-lg pl-10 pr-10 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer focus:shadow-[0_0_15px_rgba(109,81,251,0.3)]">
                                        <option disabled selected value="">Select a Service</option>
                                        <option value="audit">Smart Contract Audit</option>
                                        <option value="consulting">Web3 Consulting</option>
                                        <option value="development">DApp Development</option>
                                        <option value="nft">NFT Integration</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-500">
                                        <Icon name="expand_more" />
                                    </div>
                                </div>
                            </label>
                        </div>
                        
                         {/* Message */}
                        <label className="flex flex-col gap-2 group/input">
                            <span className="text-gray-300 text-sm font-medium group-hover/input:text-primary transition-colors">Project Details</span>
                            <textarea className="w-full bg-surface-dark border border-border-dark text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-600 focus:shadow-[0_0_15px_rgba(109,81,251,0.3)] resize-none" placeholder="Tell us about your project goals, timeline, and requirements..." rows={4}></textarea>
                        </label>
                        
                         {/* Submit Button */}
                        <div className="pt-2">
                            <button className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-lg shadow-[0_0_20px_rgba(109,81,251,0.4)] transition-all flex items-center justify-center gap-2 group/btn hover:translate-y-px hover:shadow-[0_0_30px_rgba(109,81,251,0.6)]" type="button">
                                <span>Initialize Request</span>
                                <Icon name="send" className="group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                            <p className="text-center text-gray-500 text-xs mt-4 flex items-center justify-center gap-1">
                                <Icon name="lock" className="text-[14px]" />
                                Secured by end-to-end encryption.
                            </p>
                        </div>
                     </form>
                </div>
            </div>
            
            {/* Contact Info Section */}
            <div className="lg:col-span-5 w-full flex flex-col gap-6">
                <div className="glass-panel p-8 rounded-xl flex flex-col gap-8 h-full">
                    <div>
                        <h3 className="text-white text-xl font-bold mb-6 flex items-center gap-2">
                            <span className="w-1 h-6 bg-primary rounded-full"></span>
                            Contact Information
                        </h3>
                        <div className="space-y-6">
                             {[
                                { icon: 'alternate_email', label: 'General Inquiries', val: 'hello@cryptonovalabs.io' },
                                { icon: 'chat', label: 'Support Channel', val: '@CryptoNovaSupport' },
                                { icon: 'location_on', label: 'Global HQ', val: '101 Blockchain Blvd, Decentraland, Metaverse' },
                             ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 group cursor-pointer">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <Icon name={item.icon} />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm mb-1">{item.label}</p>
                                        <p className="text-white font-medium text-lg tracking-wide">{item.val}</p>
                                    </div>
                                </div>
                             ))}
                        </div>
                    </div>
                    <hr className="border-border-dark" />
                    <div>
                        <h3 className="text-white text-sm font-bold mb-4 uppercase tracking-wider text-gray-400">Join the Community</h3>
                        <div className="flex gap-4">
                             {['close', 'sports_esports', 'send'].map((icon, i) => (
                                <a key={i} href="#" className="flex-1 bg-surface-dark border border-border-dark hover:border-primary hover:bg-primary/20 h-12 rounded-lg flex items-center justify-center text-white transition-all group">
                                    <Icon name={icon} className="group-hover:scale-110 transition-transform" />
                                </a>
                             ))}
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="mt-auto pt-4 relative rounded-lg overflow-hidden h-40 w-full bg-surface-dark border border-border-dark group">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFVaJIw7vox3SATr6EdXvIl5Cqda5DSvQYgaj3R_vruKrW479KWhQ3-12Ta5PGFLq2mR1kZTawDfnAIwil5eoHCB6W65wZLRJzvh-5wQX5WjtZNDKbUWBQZq90-iNnUSZ2knVC4bl_BDcFs6zC6nQQ7ZAgk5UtRpHpI5LQvgPTW_vnmbb4Hheq_ByYlBk6th72Y_1b_3tlTvOe5GxAScUTZWE4VbWy6pbrtwsbKxsWgzeirRbv6AsrnzhCssUVEJMnxHMqoiWzzMNb" alt="Map" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0" />
                         <div className="absolute inset-0 bg-gradient-to-t from-[#1d1835] to-transparent"></div>
                        <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-xs text-white font-mono">SYSTEM: ONLINE</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Contact;