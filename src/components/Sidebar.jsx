import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { logoutUser } from '@/api/auth';
import {
    LayoutGrid,
    Briefcase,
    FileText,
    Sparkles,
    Bookmark,
    User,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    X
} from 'lucide-react';

import { brand } from "@/constants/brand";
const Sidebar = ({
    SettingsPath = '/candidate/settings',
    menuItems = [],
    isMobileOpen = false,
    onMobileClose = () => { }
}) => {
    const location = useLocation();
    const navigate = useNavigate();
    const sidebarRef = useRef(null);

    const [isOpen, setIsOpen] = useState(true);
    const [activePath, setActivePath] = useState('');

    useEffect(() => {
        setActivePath(location.pathname);
    }, [location.pathname]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                sidebarRef.current &&
                !sidebarRef.current.contains(event.target) &&
                isMobileOpen &&
                window.innerWidth < 1024
            ) {
                onMobileClose();
            }
        };

        if (isMobileOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMobileOpen, onMobileClose]);

    useEffect(() => {
        if (isMobileOpen && window.innerWidth < 1024) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileOpen]);

    const handleClick = (href) => {
        setActivePath(href);
        navigate(href);
        if (window.innerWidth < 1024) {
            onMobileClose();
        }
    };

    const toggleSidebar = () => {
        setIsOpen((prev) => !prev);
    };

    const handleOut = () => {
        logoutUser();
        navigate('/login');
        if (window.innerWidth < 1024) {
            onMobileClose();
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`lg:hidden fixed inset-0 bg-black transition-opacity duration-300 z-40 ${isMobileOpen ? 'opacity-50' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onMobileClose}
            />

            {/* Sidebar */}
            <aside
                ref={sidebarRef}
                className={`
                    bg-white border-r border-gray-300 flex flex-col font-[Montserrat] transition-all duration-300 ease-in-out shadow-lg
                    
                    /* Desktop styles */
                    lg:relative lg:h-[calc(100vh-56px)] lg:sticky lg:top-0
                    ${isOpen ? 'lg:w-80' : 'lg:w-20'}
                    
                    /* Mobile styles */
                    fixed top-0 left-0 h-screen max-h-screen w-80 z-50
                    ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}
            >
                {/* Mobile Header with Close Button */}
                <div className="lg:hidden flex items-center justify-between px-4 py-4 border-b border-gray-300 flex-shrink-0">
                    <span className="font-['audiowide'] text-xl tracking-tight">
                        <span className="text-[#1F325A]">Hive</span>
                        <span className="text-primary-500">X</span>
                        <span className="text-[#1F325A]">perience</span>
                    </span>
                    <button
                        onClick={onMobileClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        aria-label="Close menu"
                    >
                        <X size={24} className="text-gray-700" />
                    </button>
                </div>

                {/* Sidebar Toggle Button (Desktop only) */}
                <div className="hidden lg:flex justify-end p-3 border-b border-gray-300 flex-shrink-0">
                    <button
                        onClick={toggleSidebar}
                        className={`flex items-center justify-center h-10 rounded-md bg-white border border-gray-300 hover:border-orange-500 transition-colors shadow-sm ${isOpen ? 'w-full justify-end p-2' : 'w-full'
                            }`}
                        aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
                    >
                        {isOpen ? (
                            <ChevronLeft size={20} stroke={brand.primary.base} />
                        ) : (
                            <ChevronRight size={20} stroke={brand.primary.base} />
                        )}
                    </button>
                </div>

                {/* Menu Items - Scrollable middle section */}
                <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-4">
                    <div className="space-y-1">
                        {menuItems.map(({ id, label, icon: Icon, href }) => {
                            const isActive = activePath === href;
                            return (
                                <button
                                    key={id}
                                    onClick={() => handleClick(href)}
                                    className={`group w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium cursor-pointer transition-all duration-200
                                        ${isActive
                                            ? 'bg-orange-50 text-primary-500 border border-orange-200 shadow-sm'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-primary-500'}
                                    `}
                                    title={!isOpen && window.innerWidth >= 1024 ? label : ''}
                                >
                                    <Icon size={20} className="flex-shrink-0" stroke="#FF5500" />
                                    <span
                                        className={`whitespace-nowrap transition-all duration-200 ${isOpen ? 'opacity-100 block' : 'lg:opacity-0 lg:hidden opacity-100 block'
                                            }`}
                                    >
                                        {label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* Footer - Always visible at bottom */}
                <footer className="border-t border-gray-200 px-2 pt-3 pb-3 flex-shrink-0 bg-white">
                    <div className="space-y-2">
                        <button
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium cursor-pointer transition-all duration-200
                                ${activePath === SettingsPath
                                    ? 'bg-orange-50 text-primary-500 border border-orange-200 shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-primary-500'}
                            `}
                            title={!isOpen && window.innerWidth >= 1024 ? 'Settings' : ''}
                            onClick={() => handleClick(SettingsPath)}
                        >
                            <Settings size={20} className="flex-shrink-0" stroke="#FF5500" />
                            <span className={`transition-all duration-200 ${isOpen ? 'opacity-100 block' : 'lg:opacity-0 lg:hidden opacity-100 block'
                                }`}>
                                Settings
                            </span>
                        </button>

                        <button
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-red-500 border border-gray-200 hover:bg-red-50 hover:border-red-300 cursor-pointer transition-all duration-200"
                            title={!isOpen && window.innerWidth >= 1024 ? 'Log out' : ''}
                            onClick={handleOut}
                        >
                            <LogOut size={20} className="flex-shrink-0" />
                            <span className={`transition-all duration-200 ${isOpen ? 'opacity-100 block' : 'lg:opacity-0 lg:hidden opacity-100 block'
                                }`}>
                                Log out
                            </span>
                        </button>
                    </div>
                </footer>
            </aside>
        </>
    );
};

export default Sidebar;