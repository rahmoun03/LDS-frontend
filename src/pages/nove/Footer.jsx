import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react'; // Assuming these icons are available, replacing TikTok with Mail if needed or finding alternative
import { useNavigate } from 'react-router-dom';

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

const Footer = () => {
  const navigate = useNavigate();

  const navLinks = [
    { label: 'The Cosmos', href: '/cosmos' },
    { label: 'Ignite a Star', href: '/ignite' },
    { label: 'Join the Constellation', href: '/join' },
    { label: 'The Vault', href: '/vault' },
    { label: 'Creativity & Monetization', href: '/creativity' },
    { label: 'Talk to the Explorers', href: '/Contact' },
  ];

  return (
    <footer className="bg-black bg-[url(/images/footerBG.webp)] bg-cover bg-no-repeat  text-white pt-20 pb-8 px-4 md:px-12">
      <div className="w-full max-w-7xl mx-auto">
        {/* Main Heading */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            We are the gravity<br />
            of innovation
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-24 border border-white/40 border-l-0 not-md:border-b-0 rounded-tr-3xl">
          {/* Left Column - Navigation */}
          <div className="flex flex-col justify-center gap-4 py-6 mix-blend-difference">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => navigate(link.href)}
                className="text-left text-lg md:text-xl text-gray-300 hover:text-white transition-colors duration-300 w-fit cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Column - Newsletter */}
          <div className="relative ">
            <div className="border border-white/20 rounded-bl-3xl rounded-tr-3xl p-8 md:p-10 bg-black/25 backdrop-blur-xs">
              <div className="flex items-start gap-6 mb-6">
                <div className="bg-white rounded-xl p-3 flex-shrink-0">
                  <Mail className="text-black w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-3xl font-semibold mb-2">Keep up with the latest</h3>
                  <p className="text-gray-100 text-lg">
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
                    className="flex-1 bg-gray-900/60 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  />
                  <button className="bg-[#A020F0] hover:bg-[#8a1bd0] text-white font-medium px-8 py-4 rounded-xl transition-colors duration-300 cursor-pointer">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs md:text-sm text-gray-400 tracking-wider">
          <div className="flex gap-8 mb-4 md:mb-0">
            <button className="hover:text-white transition-colors cursor-pointer">Publisher Terms</button>
            <button className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
            <button className="hover:text-white transition-colors cursor-pointer">Cookie Statement</button>
          </div>

          <div className="mb-4 md:mb-0">
            NoveXperience · All rights reserved 2026 ©
          </div>

          <div className="flex gap-4">
            <a href="#" className="bg-white text-black p-1.5 rounded hover:bg-gray-200 transition-colors cursor-pointer">
              <Instagram size={20} />
            </a>
            <a href="#" className="bg-white text-black p-1.5 rounded hover:bg-gray-200 transition-colors cursor-pointer">
              <TikTok size={20} />
            </a>
            <a href="#" className="bg-white text-black p-1.5 rounded hover:bg-gray-200 transition-colors cursor-pointer">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;