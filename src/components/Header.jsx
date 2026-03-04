import React, { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";

const Header = ({ setActiveSection, setViewMode, activeSection, activeLink, setActiveLink }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerBgClass = isScrolled ? "bg-white shadow-md" : "bg-gray-900/80";
  const textColor = isScrolled ? "text-gray-900" : "text-white";
  const hoverTextColor = "hover:text-[#F65A4E]";

  const navItems = [
    {
      name: "Services",
      href: '#Services',
      submenu: [
        { name: "Recruiters", href: "#recruiters", viewMode: "recruiter" },
        { name: "Job Seekers", href: "#jobseekers", viewMode: "candidate" },
      ],
    },
    { name: "About us", href: "#about", section: "about" },
    { name: "Career", href: "#career", section: "career" },
    { name: 'Contact", href: "#contact", section: "Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${headerBgClass}`}
      style={{ height: 48 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between h-12">
        <a
          href="/hiveXprience"
          className={`text-xl tracking-wide flex items-center transition-colors duration-300 font-[Audiowide] ${textColor}`}
          onClick={() => {
            console.log("Logo clicked, resetting to welcome");
            setActiveSection(null);
            setActiveLink(null);
          }}
        >
          Hive<span className="text-[#e53935]">X</span>perience
        </a>

        <div className="hidden md:flex items-center space-x-10 relative">
          {navItems.map((item) =>
            item.submenu ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <a
                  href={item.href}
                  className={`relative cursor-pointer text-lg font-semibold transition-colors duration-300 ${activeLink === item.name ? "text-[#F65A4E]" : textColor} ${hoverTextColor}`}
                  onClick={(e) => {
                    e.preventDefault();
                    console.log(`Nav item clicked: ${item.name}, setting activeSection: services, activeLink: ${item.name}`);
                    setActiveLink(item.name);
                    setActiveSection('Services');
                    setServicesOpen(!servicesOpen);
                  }}
                >
                  {item.name}
                  {activeLink === item.name && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-[#F65A4E] rounded-full"></span>
                  )}
                </a>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 bg-white rounded-md shadow-lg py-2 min-w-[150px] z-50"
                    >
                      {item.submenu.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          className={`block px-4 py-2 text-gray-800 hover:bg-[#F65A4E] hover:text-white transition ${activeLink === sub.name ? "text-[#F65A4E]" : ""}`}
                          onClick={(e) => {
                            e.preventDefault();
                            console.log(`Submenu item clicked: ${sub.name}, setting activeSection: services, viewMode: ${sub.viewMode}, activeLink: ${sub.name}`);
                            setActiveSection('Services');
                            setViewMode(sub.viewMode);
                            setServicesOpen(false);
                            setActiveLink(sub.name);
                          }}
                        >
                          {sub.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a
                key={item.name}
                href={item.href}
                className={`relative text-lg font-semibold transition-colors duration-300 ${activeLink === item.name ? "text-[#F65A4E]" : textColor} ${hoverTextColor}`}
                onClick={(e) => {
                  e.preventDefault();
                  console.log(`Nav item clicked: ${item.name}, setting activeSection: ${item.section}, activeLink: ${item.name}`);
                  setActiveSection(item.section);
                  setActiveLink(item.name);
                  setServicesOpen(false);
                }}
              >
                {item.name}
                {activeLink === item.name && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-[#F65A4E] rounded-full"></span>
                )}
              </a>
            )
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Header;