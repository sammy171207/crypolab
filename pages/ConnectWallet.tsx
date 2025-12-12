import React, { useState } from 'react';
import Icon from '../components/Icon';

const ConnectWallet: React.FC = () => {

    const wallets = [
        { name: 'MetaMask', icon: 'pets', desc: 'Browser Extension & Mobile', color: 'text-orange-500', bg: 'bg-orange-500/20' },
        { name: 'WalletConnect', icon: 'qr_code', desc: 'Connect via QR Code', color: 'text-blue-500', bg: 'bg-blue-500/20' },
        { name: 'Coinbase Wallet', icon: 'account_balance_wallet', desc: 'Mobile & Extension', color: 'text-blue-600', bg: 'bg-blue-600/20' },
        { name: 'Ledger', icon: 'usb', desc: 'Hardware Wallet', color: 'text-white', bg: 'bg-white/10' },
        { name: 'Phantom', icon: 'grid_view', desc: 'Solana & Multi-chain', color: 'text-purple-400', bg: 'bg-purple-400/20' },
    ];

    return (
        <div className="min-h-screen py-20 px-6 flex items-center justify-center relative">
            {/* Background Layers */}
            <div className="absolute inset-0 bg-background-dark overflow-hidden">
                <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50"></div>
                <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] mix-blend-screen opacity-50"></div>
            </div>

            <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
                {/* Left Side */}
                <div className="flex flex-col gap-8 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 w-fit">
                        <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-[10px] font-bold tracking-widest text-green-400 uppercase">Secure Connection</span>
                    </div>

                    <div>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">
                            Connect your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B084FF] to-[#FF4DDE]">Web3 Wallet</span>
                        </h1>
                        <p className="text-lg text-gray-400 leading-relaxed mt-6">
                            Access the CryptoNova ecosystem securely. Connect your wallet to manage your portfolio, access premium audit tools, and view your transaction history.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="size-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                                <Icon name="verified_user" className="text-primary text-2xl" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Bank-Grade Security</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">We use end-to-end encryption and never store your private keys. Your assets remain under your control.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="size-12 rounded-xl bg-accent-pink/20 border border-accent-pink/30 flex items-center justify-center flex-shrink-0">
                                <Icon name="hub" className="text-accent-pink text-2xl" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Multi-Chain Support</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">Seamlessly interact with Ethereum, Polygon, Solana, and other major networks from a single dashboard.</p>
                            </div>
                        </div>
                    </div>

                    <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                        By connecting a wallet, you agree to CryptoNova Labs' <a href="#" className="text-primary hover:underline">Terms of Service</a> and acknowledge that you have read and understand the <a href="#" className="text-primary hover:underline">Privacy Protocol</a>.
                    </p>
                </div>

                {/* Right Side Wallet List */}
                <div className="bg-[#151221] border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-8">
                        <Icon name="account_balance_wallet" className="text-primary text-2xl" />
                        <h2 className="text-2xl font-bold text-white">Select Wallet</h2>
                    </div>

                    <div className="space-y-3">
                        {wallets.map((wallet, i) => (
                            <button key={i} className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className={`size-12 rounded-full ${wallet.bg} flex items-center justify-center`}>
                                        <Icon name={wallet.icon} className={`${wallet.color} text-2xl`} />
                                    </div>
                                    <div className="text-left">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-white font-bold">{wallet.name}</h3>
                                            {i === 0 && <span className="bg-white/10 text-gray-300 text-[10px] font-bold px-2 py-0.5 rounded-full">Popular</span>}
                                        </div>
                                        <p className="text-xs text-gray-400">{wallet.desc}</p>
                                    </div>
                                </div>
                                <Icon name="arrow_forward" className="text-gray-500 group-hover:text-white transition-colors" />
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <button className="text-sm text-gray-400 hover:text-white underline decoration-gray-600 underline-offset-4 transition-all">
                            I don't have a wallet
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConnectWallet;
