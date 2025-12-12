import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/casestudies' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Team', path: '/team' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-dark font-display text-white overflow-x-hidden">
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-background-dark/90 backdrop-blur-md border-white/5 shadow-lg' : 'bg-transparent border-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-10 rounded-xl bg-gradient-to-tr from-primary to-accent-pink flex items-center justify-center neon-glow group-hover:scale-105 transition-transform">
              <Icon name="token" className="text-white text-xl" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">CryptoNova <span className="text-primary font-normal">Labs</span></h2>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-white hover:text-glow ${isActive(link.path) ? 'text-white border-b-2 border-primary pb-1' : 'text-gray-400'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <Link to="/portal" className="hidden sm:flex h-10 px-5 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold transition-all">
              Client Portal
            </Link>
            <Link to="/connect-wallet" className="hidden md:flex h-10 px-5 items-center justify-center rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-all shadow-[0_0_15px_rgba(109,81,251,0.5)] hover:shadow-[0_0_25px_rgba(109,81,251,0.6)] hover:-translate-y-0.5">
              <Icon name="account_balance_wallet" className="mr-2 text-sm" />
              Connect Wallet
            </Link>
            <button
              className="lg:hidden p-2 text-gray-300 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-2xl" />
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-background-dark/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 animate-fade-in-up">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-lg font-medium transition-colors ${isActive(link.path) ? 'text-primary' : 'text-gray-300'
                  }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/connect-wallet" className="w-full h-12 mt-4 flex items-center justify-center rounded-lg bg-primary text-white text-base font-bold" onClick={() => setMobileMenuOpen(false)}>
              Connect Wallet
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0f0b1a] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="size-8 rounded-full bg-primary flex items-center justify-center">
                  <Icon name="token" className="text-white text-sm" />
                </div>
                <h2 className="text-xl font-bold text-white">CryptoNova Labs</h2>
              </div>
              <p className="text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">
                Empowering the decentralized future through secure, scalable, and innovative blockchain solutions.
              </p>
              <div className="flex gap-4">
                {['public', 'alternate_email', 'chat'].map((icon) => (
                  <a key={icon} href="#" className="size-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300">
                    <Icon name={icon} className="text-lg" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                {['About Us', 'Careers', 'Partners', 'Contact'].map(item => (
                  <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Resources</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                {['Documentation', 'Audit Reports', 'Blog', 'Terms of Service'].map(item => (
                  <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">© 2024 CryptoNova Labs. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-gray-500">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;