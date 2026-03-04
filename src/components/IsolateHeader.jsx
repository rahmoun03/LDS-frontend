import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../public/logo/HiveXperience.png'
import { gsap } from 'gsap';
import { useRef } from 'react';


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const headerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      headerRef.current,
      { opacity: 0, y: -100 },
      { opacity: 1, y: 0, duration: 2, ease: "power3.out" }
    );
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'The Hive', path: '/hive' },
    { name: 'Foraging a Profile', path: '/hive/foraging-profile' },
    { name: 'About Hive', path: '/hive/about-us' },
    { name: 'Join the Swarm', path: '/hive/careers' },
    { name: 'The Vault', path: '/hive/vault' }
  ];


  return (
    <nav ref={headerRef} className="sticky top-0 z-50 bg-white py-4">
      {/* Container for consistent width */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between">

          {/* 1. Logo - Hidden on mobile, visible on desktop */}
          <div className="hidden lg:block flex-shrink-0">
            <Link to="/hive" className="flex items-center">
              <img src={logo} alt="Logo" className="h-10 w-auto" loading="lazy" />
            </Link>
          </div>



          {/* 3. Right Side Buttons */}
          <div className="flex items-center gap-3">
            {/* Talk to the Queen Button - Hidden on mobile, visible on desktop */}
            <Link
              to="/hive/contact"
              className="hidden lg:flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#e53935] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:scale-105"
            >
              <span>Talk to the Queen</span>
              <div className="flex space-x-0.5">
                <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
              </div>
            </Link>

            {/* Menu Button - Icon only on mobile, full on desktop */}
            <button
              onClick={() => {
                console.log('Menu clicked, current state:', isMenuOpen);
                setIsMenuOpen(!isMenuOpen);
              }}
              className="relative z-[110] group flex items-center gap-2 rounded-full border-2 border-[#FF6B00] bg-white px-3 py-2.5 sm:px-5 text-sm font-semibold text-[#FF6B00] transition-all hover:bg-gradient-to-r hover:from-[#FF6B00] hover:to-[#e53935] hover:text-white hover:border-transparent"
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

      {/* 3. Fullscreen Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-white pt-20"
          id="mobile-menu"
          style={{ minHeight: '100vh' }}
        >
          {/* Logo at top of menu - Mobile only */}
          <div className="lg:hidden flex justify-center py-8 border-b border-gray-100">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <img src={logo} alt="Logo" className="h-10 w-66" loading="lazy" />
            </Link>
          </div>

          {/* Navigation Links - Centered */}
          <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
            <div className="space-y-8 text-center">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-3xl sm:text-4xl font-bold text-[#1a365d] hover:text-[#FF6B00] transition-all hover:scale-105"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Section - Buttons */}
          <div className="border-t border-gray-200 px-6 py-8">
            <div className="flex flex-col items-center justify-center gap-6 max-w-md mx-auto">
              {/* Talk to the Queen - Mobile only */}


              <div className="flex flex-row sm:flex-row items-center justify-center gap-4 w-full">
                {/* Login Button */}
                <button
                  onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                  className="rounded-full bg-gradient-to-r from-[#FF6B00] to-[#e53935] px-10 py-3.5 font-semibold text-white transition-all hover:shadow-lg hover:scale-105 active:scale-95 min-w-[160px] text-lg"
                >
                  Login
                </button>
                {/* Sign Up Button */}
                <button
                  onClick={() => { navigate('/Register'); setIsMenuOpen(false); }}
                  className="rounded-full border-2 border-[#FF6B00] bg-transparent px-10 py-3.5 font-semibold text-[#FF6B00] transition-all hover:bg-gradient-to-r hover:from-[#FF6B00] hover:to-[#e53935] hover:text-white hover:border-transparent hover:shadow-lg hover:scale-105 min-w-[160px] text-lg"
                >
                  Sign Up
                </button>
              </div>
              <Link
                to="/hive/contact"
                onClick={() => setIsMenuOpen(false)}
                className="lg:hidden flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#e53935] px-8 py-3.5 text-lg font-bold text-white transition-all shadow-lg hover:scale-105 w-full sm:w-auto justify-center"
              >
                <span>Talk to the Queen</span>
                <div className="flex space-x-0.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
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