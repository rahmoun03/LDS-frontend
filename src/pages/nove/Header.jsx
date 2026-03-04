import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Logo from './assets/logo.svg';
import { useBeginingStore } from './store/BeginingStore';

gsap.registerPlugin(ScrollTrigger);

const Header = () => {

  const introFinished = useBeginingStore((s) => s.introFinished);


  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const headerRef = useRef(null);

  useGSAP(() => {
    if (!introFinished) {
      return;
    }
    // Initial animation
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1.0, ease: "power3.out" }
    );

    // Hide on scroll down, show on scroll up
    ScrollTrigger.create({
      start: "top top",
      end: 99999,
      onUpdate: (self) => {
        if (isMenuOpen) return; // Don't hide if menu is open

        const scrollTop = self.scroll();
        const direction = self.direction;

        if (direction === -1 || scrollTop < 50) {
          gsap.to(headerRef.current, { yPercent: 0, duration: 0.3, ease: "power2.out" });
        } else if (direction === 1 && scrollTop > 50) {
          gsap.to(headerRef.current, { yPercent: -100, duration: 0.3, ease: "power2.in" });
        }
      }
    });
  }, { scope: headerRef, dependencies: [isMenuOpen, introFinished] });

  const navLinks = [
    { name: 'The Home', path: '/' },
    { name: 'The Nove', path: '/nove' },
    { name: 'Our Missions', path: '/nove/missions' },
    { name: 'About Nove', path: '/nove/about' },
    { name: 'Join the Crew', path: '/nove/careers' },
    { name: 'The Vault', path: '/nove/vault' }
  ];

  if (!introFinished) {
    return null;
  }

  return (
    <nav ref={headerRef} className="fixed top-0 left-0 opacity-0 w-full z-50 bg-transparent backdrop-blur-sm border-b border-white/10 py-4">
      {/* Container for consistent width */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between">

          {/* Logo - Hidden on mobile, visible on desktop */}
          <div className="hidden lg:block flex-shrink-0">
            <Link to="/nove" className="flex items-center">
              <img src={Logo} alt="Nove Experience" className="h-10 w-auto" loading="lazy" />
            </Link>
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Talk to the Explorers Button - Hidden on mobile, visible on desktop */}
            <Link
              to="/nove/contact"
              className="hidden lg:flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-gray-200 hover:scale-105"
            >
              <span>Talk to the Explorers</span>
              <div className="flex space-x-0.5">
                <div className="h-1.5 w-1.5 rounded-full bg-black"></div>
                <div className="h-1.5 w-1.5 rounded-full bg-black"></div>
              </div>
            </Link>

            {/* Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative z-[110] group flex items-center gap-2 rounded-full border-2 border-white bg-transparent px-3 py-2.5 sm:px-5 text-sm font-semibold text-white transition-all hover:bg-white hover:text-black"
            >
              <span className="hidden sm:inline">Menu</span>
              {/* Hamburger Icon */}
              <div className={`flex flex-col justify-center items-center w-5 h-4 transition-all ${isMenuOpen ? 'gap-0' : 'gap-1'}`}>
                <span className={`block w-4 h-0.5 bg-current rounded-full transform transition-all ${isMenuOpen ? 'rotate-45 translate-y-0.5' : ''}`}></span>
                <span className={`block w-4 h-0.5 bg-current rounded-full transition-all ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block w-4 h-0.5 bg-current rounded-full transform transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-black pt-20"
          id="mobile-menu"
          style={{ minHeight: '100vh' }}
        >
          {/* Logo at top of menu - Mobile only */}
          <div className="lg:hidden flex justify-center py-8 border-b border-white/10">
            <Link to="/nove" onClick={() => setIsMenuOpen(false)}>
              <img src={Logo} alt="Logo" className="h-10 w-auto" loading="lazy" />
            </Link>
          </div>

          {/* Navigation Links - Centered */}
          <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
            <div className="space-y-8 text-center">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-3xl sm:text-4xl font-bold text-white hover:text-gray-400 transition-all hover:scale-105"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Section - Buttons */}
          <div className="border-t border-white/10 px-6 py-8">
            <div className="flex flex-col items-center justify-center gap-6 max-w-md mx-auto">
              <div className="flex flex-row items-center justify-center gap-4 w-full">
                {/* Login Button */}
                <button
                  onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                  className="rounded-full bg-white px-10 py-3.5 font-semibold text-black transition-all hover:bg-gray-200 hover:scale-105 active:scale-95 min-w-[140px] text-lg"
                >
                  Login
                </button>
                {/* Sign Up Button */}
                <button
                  onClick={() => { navigate('/Register'); setIsMenuOpen(false); }}
                  className="rounded-full border-2 border-white bg-transparent px-10 py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-black hover:scale-105 min-w-[140px] text-lg"
                >
                  Sign Up
                </button>
              </div>

              {/* Talk to the Explorers - Mobile only */}
              <Link
                to="/nove/contact"
                onClick={() => setIsMenuOpen(false)}
                className="lg:hidden flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-lg font-bold text-black transition-all hover:bg-gray-200 hover:scale-105 w-full sm:w-auto justify-center"
              >
                <span>Talk to the Explorers</span>
                <div className="flex space-x-0.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-black"></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-black"></div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;