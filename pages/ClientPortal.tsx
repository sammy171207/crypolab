import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const ClientPortal: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const features = [
        { icon: 'analytics', title: 'Real-time Analytics', desc: 'Track performance metrics & gas usage.', color: 'text-primary' },
        { icon: 'bug_report', title: 'Audit Reports', desc: 'View vulnerability assessments instantly.', color: 'text-accent-pink' },
        { icon: 'support_agent', title: 'Priority Support', desc: 'Direct line to our blockchain engineers.', color: 'text-primary' },
        { icon: 'folder_shared', title: 'Project Files', desc: 'Secure repository for contracts & keys.', color: 'text-blue-400' },
    ];

    return (
        <div className="min-h-screen py-16 px-6 flex items-center justify-center relative overflow-hidden">
            {/* Background Layers */}
            <div className="absolute inset-0 bg-background-dark">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-pink/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
                {/* Left Side Content */}
                <div className="flex flex-col gap-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 w-fit">
                        <Icon name="lock" className="text-primary text-sm" />
                        <span className="text-xs font-bold tracking-widest text-gray-300 uppercase">Secure Client Access</span>
                    </div>

                    <div>
                        <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
                            Manage Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-pink">Web3 Ecosystem</span>
                        </h1>
                        <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
                            Welcome to the CryptoNova Client Portal. Access your project dashboard, real-time audit reports, and exclusive DeFi tools in one secure environment.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {features.map((item, i) => (
                            <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-5 hover:bg-white/10 transition-all cursor-default">
                                <div className={`size-10 rounded-lg bg-white/5 flex items-center justify-center ${item.color} mb-3`}>
                                    <Icon name={item.icon} className="text-xl" />
                                </div>
                                <h3 className="text-white font-bold mb-1">{item.title}</h3>
                                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side Login Card */}
                <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent-pink rounded-3xl blur opacity-20"></div>
                    <div className="relative bg-[#151221] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-bold text-white mb-2">Client Login</h2>
                            <p className="text-gray-400 text-sm">Enter your credentials to access the dashboard</p>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                                <div className="relative">
                                    <Icon name="mail" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@company.com"
                                        className="w-full h-12 bg-white rounded-lg pl-11 pr-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Password</label>
                                </div>
                                <div className="relative">
                                    <Icon name="lock" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full h-12 bg-white rounded-lg pl-11 pr-12 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary font-bold tracking-widest"
                                    />
                                    <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary">
                                        <Icon name="visibility" className="text-lg" />
                                    </button>
                                </div>
                                <div className="flex justify-end pt-1">
                                    <a href="#" className="text-xs text-primary hover:text-primary-hover transition-colors">Forgot password?</a>
                                </div>
                            </div>

                            <button className="w-full h-12 bg-gradient-to-r from-primary to-[#8B74FF] hover:opacity-90 text-white font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1">
                                Sign In to Portal
                                <Icon name="login" className="text-xl" />
                            </button>
                        </form>

                        <div className="my-8 flex items-center">
                            <div className="flex-1 h-px bg-white/10"></div>
                            <span className="px-4 text-xs text-gray-500">Or continue with</span>
                            <div className="flex-1 h-px bg-white/10"></div>
                        </div>

                        <button className="w-full h-12 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-3 group">
                            <div className="size-6 rounded bg-[#F6851B] flex items-center justify-center text-black">
                                <Icon name="account_balance_wallet" className="text-xs" />
                            </div>
                            Connect Web3 Wallet
                        </button>

                        <p className="mt-8 text-center text-xs text-gray-500">
                            Don't have a client account? <a href="#" className="text-white font-bold hover:text-primary transition-colors">Contact Sales</a>
                        </p>
                    </div>
                    <div className="mt-6 text-center flex items-center justify-center gap-2 text-xs text-gray-600">
                        <Icon name="verified_user" className="text-sm" />
                        256-bit SSL Encrypted Connection
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientPortal;
