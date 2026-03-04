import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react'; // Assuming these icons are available, replacing TikTok with Mail if needed or finding alternative
import { useNavigate } from 'react-router-dom';
import FooterBackground from '../assets/hive/footerbg.svg';
// Custom TikTok icon since it might not be in the lucide-react version used
const TikTok = ({ size = 24, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
);

const FooterLanding = () => {
    const navigate = useNavigate();

    const navLinks = [
        { label: 'Home', href: '/' },
        { label: 'The Hive', href: '/hive' },
        { label: 'Foraging a Profile', href: '/hive/foraging-profile' },
        { label: 'About Hive', href: '/hive/about-us' },
        { label: 'Join the Swarm', href: '/hive/careers' },
        { label: 'The Vault', href: '/hive/vault' }
    ];


    return (
        <footer
            //   style={{ backgroundImage: `url(${FooterBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            className="bg-black/40 backdrop-blur-md text-white pt-20 pb-8 px-4 md:px-12 border-t border-white/20">
            <div className="max-w-7xl mx-auto">
                {/* Main Heading */}
                <div className="mb-16">
                    <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                        We are the gravity<br />
                        of innovation
                    </h2>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 border border-white/20 border-l-0  rounded-tr-3xl">
                    {/* Left Column - Navigation */}
                    <div className="flex flex-col space-y-6 ">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => navigate(link.href)}
                                className="text-left text-lg md:text-xl text-white/70 hover:text-white transition-colors duration-300 w-fit"
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* Right Column - Newsletter */}
                    <div className="relative ">
                        <div className="border border-white/20 rounded-bl-3xl rounded-tr-3xl p-8 md:p-10 bg-white/5 backdrop-blur-sm">
                            <div className="flex items-start gap-6 mb-6">
                                <div className="bg-[#FF6B00] rounded-xl p-3 flex-shrink-0">
                                    <Mail className="text-white w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-semibold mb-2">Keep up with the latest</h3>
                                    <p className="text-white/60 text-lg">
                                        Subscribe to our newsletter to get the latest nove explosions.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <label className="block text-lg mb-3">Subscribe to our newsletter</label>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                                    />
                                    <button className="bg-[#FF6B00] hover:bg-[#FF6B00] text-white font-medium px-8 py-4 rounded-xl transition-colors duration-300">
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs md:text-sm text-white/60 uppercase tracking-wider">
                    <div className="flex gap-8 mb-4 md:mb-0">
                        <button className="hover:text-white transition-colors">Publisher Terms</button>
                        <button className="hover:text-white transition-colors">Privacy Policy</button>
                        <button className="hover:text-white transition-colors">Cookie Statement</button>
                    </div>

                    <div className="mb-4 md:mb-0">
                        © Hivexperience2025 · All rights reserved
                    </div>

                    <div className="flex gap-4">
                        <a href="#" className="bg-[#FF6B00] text-white p-1.5 rounded hover:bg-[#FF6B00] transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="bg-[#FF6B00] text-white p-1.5 rounded hover:bg-[#FF6B00] transition-colors">
                            <TikTok size={20} />
                        </a>
                        <a href="#" className="bg-[#FF6B00] text-white p-1.5 rounded hover:bg-[#FF6B00] transition-colors">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterLanding;