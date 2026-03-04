import React, { useEffect, useState, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import TopNav from '../../../src/components/TopNav';
import Sidebar from '../../../src/components/Sidebar';
import {
  LayoutGrid,
  Briefcase,
  FileText,
  Users,
  Settings,
  LogOut,
  User,
  ChevronDown,
  Upload,
  LayoutDashboard,
  ChevronRight,
  BriefcaseBusiness,
  ChevronLeft,
  X
} from 'lucide-react';
import { Toaster } from "react-hot-toast";
import { useLocation, useNavigate } from 'react-router-dom';
import { useCandidateUserStore } from '../../store/UserStore';
import { useSocketStore } from '../../store/socketStore';
import { useGetAccessToken } from '../../store/useAccessToken';
import { logoutUser } from '@/api/auth';

import { brand } from "@/constants/brand";
const NestedSidebar = ({
  settingsPath = '/settings',
  dashboard = { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/admin/pages/dashboard' },
  clientMenu = [
    { id: 'client-req', label: 'Requests', icon: FileText, href: '/admin/pages/client' },
    { id: 'client-list', label: 'Clients List', icon: Users, href: '/admin/pages/ListClient' },
    { id: 'job-requests', label: 'Job Offers', icon: Briefcase, href: '/admin/pages/job-requests' }
  ],
  candidateMenu = [
    { id: 'cand-req', label: 'Requests', icon: FileText, href: '/admin/pages/candidate' },
    { id: 'cand-list', label: 'Candidates List', icon: User, href: '/admin/pages/listCandidate' },
  ],
  uploadMenu = { id: 'upload-resume', label: 'Upload Resume', icon: Upload, href: '/admin/pages/uploadResumes' },
  postoffers = { id: 'post-offers', label: 'Post Job Offers', icon: BriefcaseBusiness, href: '/admin/pages/postOffers' },
  isMobileOpen = false,
  onMobileClose = () => { }
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const sidebarRef = useRef(null);

  // Manual sidebar toggle state (desktop)
  const [isOpen, setIsOpen] = useState(true);
  const [activePath, setActivePath] = useState(location.pathname);

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);

  // Click outside to close functionality (mobile only)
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

  // Prevent body scroll when mobile sidebar is open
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
    // Close mobile sidebar after navigation
    if (window.innerWidth < 1024) {
      onMobileClose();
    }
  };

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };

  const handleOut = () => {
    logoutUser();
    navigate('/auth/login');
    if (window.innerWidth < 1024) {
      onMobileClose();
    }
  };

  const Item = ({ label, Icon, href }) => {
    const isActive = activePath === href;
    return (
      <button
        onClick={() => handleClick(href)}
        className={`group w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200
          ${isActive ? 'bg-orange-50 text-primary-500' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
        `}
        title={!isOpen && window.innerWidth >= 1024 ? label : ''}
      >
        <Icon size={20} className={`flex-shrink-0 transition-colors ${isActive ? 'stroke-primary-500' : 'stroke-gray-500 group-hover:stroke-gray-900'}`} />
        <span className={`whitespace-nowrap transition-all duration-200 ${isOpen ? 'opacity-100 block' : 'lg:opacity-0 lg:hidden opacity-100 block'
          }`}>
          {label}
        </span>
      </button>
    );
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
          bg-white border-r border-gray-300 flex flex-col py-4 justify-between font-[Montserrat] transition-all duration-300 ease-in-out shadow-lg
          
          /* Desktop styles */
          lg:relative lg:h-[calc(100vh-4rem)]
          ${isOpen ? 'lg:w-80' : 'lg:w-20'}
          
          /* Mobile styles */
          fixed top-0 left-0 h-full w-80 z-50
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Mobile Header with Close Button */}
        <div className="lg:hidden flex items-center justify-between px-4 pb-4 border-b border-gray-300">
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
        <div className="hidden lg:flex justify-end p-3 border-b border-gray-300">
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

        {/* Menu Items */}
        <div className="flex-1 px-4 py-4 space-y-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200">

          {/* SHARED */}
          <div className="space-y-1">
            <div className={`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ${isOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
              General
            </div>
            <Item label="Dashboard" Icon={LayoutDashboard} href="/admin/pages/dashboard" />
          </div>

          {/* HIVE SECTION */}
          <div className="space-y-1">
            <div className={`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ${isOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
              Hive
            </div>
            {/* Hive Items flattened */}
            <Item label="Clients List" Icon={Users} href="/admin/pages/ListClient" />
            <Item label="Job Offers" Icon={Briefcase} href="/admin/pages/job-requests" />

            <Item label="Candidate Requests" Icon={FileText} href="/admin/pages/candidate" />
            <Item label="Candidates List" Icon={User} href="/admin/pages/listCandidate" />

            <Item label="Upload Resume" Icon={Upload} href="/admin/pages/uploadResumes" />
          </div>

          {/* NOVE SECTION */}
          <div className="space-y-1">
            <div className={`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ${isOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
              Nove
            </div>

            <Item label="Request Client" Icon={FileText} href="/admin/pages/client" />
            <Item label="Post Offers" Icon={BriefcaseBusiness} href="/admin/pages/postOffers" />
          </div>

        </div>

        {/* Footer */}
        <div className="space-y-2 px-2 border-t border-gray-200 pt-4 mt-4">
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
      </aside>
    </>
  );
};

function ClientLayout() {
  const { user } = useCandidateUserStore();
  const connect = useSocketStore((state) => state.connect);
  const access = useGetAccessToken((state) => state.access);

  // Mobile sidebar state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    connect(access);
  }, [access]);

  const menuItems = [
    { id: 0, label: 'Dashboard', icon: LayoutGrid, href: '/admin/pages/dashboard' },
  ];

  return (
    <div className="relative w-full min-h-screen h-screen text-gray-800 bg-gray font-sans overflow-y-hidden">
      <TopNav onMenuClick={() => setIsMobileSidebarOpen(true)} />
      <Toaster />
      <section className='flex flex-row w-full h-screen overflow-y-hidden'>
        {user?.is_staff ? (
          <NestedSidebar
            isMobileOpen={isMobileSidebarOpen}
            onMobileClose={() => setIsMobileSidebarOpen(false)}
          />
        ) : (
          <Sidebar
            SettingsPath='/recruiter/settings'
            menuItems={menuItems}
            isMobileOpen={isMobileSidebarOpen}
            onMobileClose={() => setIsMobileSidebarOpen(false)}
          />
        )}
        <main className='overflow-auto no-scrollbar flex content-center w-full bg-gray-200'>
          <Outlet />
        </main>
      </section>
    </div>
  );
}

export default ClientLayout;
