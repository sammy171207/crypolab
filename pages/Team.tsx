import React from 'react';
import Icon from '../components/Icon';

const Team: React.FC = () => {
    const teamMembers = [
        {
            name: "Alex Vane",
            role: "Founder & CTO",
            bio: "Architecting the decentralized future with 10+ years in crypto and former lead at Ethereum Foundation.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiYISqJrmXoNhBisJKRXCdiqnp8Kxu6pJBQVO3Mzjt9rW8_JqDHGUFnT2tSGY6rseWz3LdRRxrcQafijtqvmibHN8ZV4Q8pPJ7DOlvkdBJcbLKJVO-uCmfQNmCN2Mj_6Eih8NFPC7RDl_emZAgVyyNaD8w95Oon2Qy8a5sddHJzEx-sJ3QMdf5j_NrevNIFXFyRODYIrPOxOgumEbw1tB5Gs_Hb8X_AYj1T8SmdXg8E6QAoY15IVIhZnu6p5oI6f4G2va6D9Y2Qs6b",
            icon: "code"
        },
        {
            name: "Sarah Chen",
            role: "Lead Blockchain Eng.",
            bio: "Building scalable layer-2 solutions for mass adoption. Expert in Rust and Solidity development.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlnmhGJtjyCZuifKlvHGtkJP2oyWXqWyoxE3q37xoeXviLNy0XOYSYXQ_kKBP3GRUlu2102sgVd5w4nluuBOJexNOlcxidaw796RRzO-jU1JG9WWYQrScWr8y59ICIyyEKYPHqtJevgPtWEVH_U2XY_gcUP3cfBlo1ghl-prNdTvJcDxc2buxVpXnIO0zqvjPYvbO7afNgU4CX45_A8E3ttrHZLMfQXIn2So7BIT_iAHFWzBEK2xTVWl3JbScJ9huZDssaOcHqDHnQ",
            icon: "engineering"
        },
        {
            name: "Marcus Thorne",
            role: "Head of Audits",
            bio: "Ensuring security at the protocol level with rigorous smart contract auditing and white-hat hacking.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJJAgeCTTEWt9n2NrLRnMjTRFZpGKYODORcslybVhaGj8UTCDOktZ7TPPSNKQfwsFjelcPW94fmF4hQSnX8xdlNDfPMokyZ11w0ttWxk8EVZF9HFNvKCV92IqaY5ritkz1T0GKSVBi-i3VYtrEPG1DPv82rAfg1Pmc1z-8G4H3-Gz0AQIFYLUTTDxS-3e7buL4bU8Qn92glexPKSvtzJrZScIS0H2ksfXlFfulyiqUNyKWXqn22oA9ek2Re8WoGJw_wPHV451qgp0M",
            icon: "security"
        },
        {
            name: "Elara Vance",
            role: "DeFi Strategy Lead",
            bio: "Optimizing yield strategies and tokenomics models to maximize capital efficiency for clients.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNvXDybHnyskSjGE4kgz9uZvdfTBd6CmBFzWy-wcrQ28iRbPgt8Oo1R1JBvu5tIc0NHzAjmzoZPVDbIfSLtzOo2nb8MnTQKOV36671gsInyNQXvb9XTct_but3E8uZ7g6f3IzG08hkrpGFiWkIQtu6I666aMo5qtYqqDUdMQo7w-DpAch0LKmDkMv81P6Cuv9t3-kP31va08tQEScP_5QDYRrov3bUVb_sGnnDVYBroA9107RjECnWUbLaWVq__cOPo_x_6fP4kmQN",
            icon: "trending_up"
        }
    ];

  return (
    <div className="relative min-h-screen flex flex-col items-center py-16 px-4 md:px-8">
        {/* Page Heading Section */}
        <div className="w-full max-w-5xl mb-16 text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-6">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                The Architects
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl text-glow">
                Meet the Visionaries
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-400">
                The brilliant minds architecting the decentralized future at CryptoNova Labs. We combine decades of experience in blockchain, cryptography, and finance to build the next generation of Web3.
            </p>
        </div>

        {/* Team Grid Section */}
        <div className="w-full max-w-7xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {teamMembers.map((member, idx) => (
                    <div key={idx} className="group relative flex flex-col overflow-hidden rounded-2xl glass-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-neon-glow">
                        <div className="relative mb-6 mx-auto">
                            <div className="absolute inset-0 rounded-full bg-primary blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <div 
                                className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-primary/30 group-hover:border-primary transition-colors bg-center bg-cover" 
                                style={{ backgroundImage: `url('${member.image}')` }}
                            ></div>
                            <div className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                                <Icon name={member.icon} className="text-[18px]" />
                            </div>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{member.name}</h3>
                            <span className="mb-3 text-xs font-bold uppercase tracking-wider text-primary">{member.role}</span>
                            <p className="mb-6 text-sm leading-relaxed text-gray-400">
                                {member.bio}
                            </p>
                            <div className="mt-auto flex gap-4">
                                <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Icon name="alternate_email" className="text-[20px]" /></a>
                                <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Icon name="link" className="text-[20px]" /></a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 w-full max-w-5xl rounded-3xl bg-gradient-to-r from-[#1E1B2E] to-[#2D2447] p-1 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-primary/10 blur-[80px]"></div>
            <div className="relative flex flex-col items-center justify-between gap-8 px-6 py-12 text-center md:flex-row md:px-12 md:text-left">
                <div className="flex flex-col gap-3">
                    <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Join the Revolution</h2>
                    <p className="max-w-lg text-gray-400">
                        Passionate about Web3? We are always looking for exceptional talent to join our decentralized team.
                    </p>
                </div>
                <div className="flex shrink-0">
                    <button className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-base font-bold text-white shadow-lg transition-all hover:bg-primary-hover hover:scale-105">
                        View Open Positions
                        <Icon name="arrow_forward" className="text-[20px]" />
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Team;