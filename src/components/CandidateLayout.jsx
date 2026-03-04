import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Background from './Background';
import TopNav from './TopNav';
import Sidebar from './Sidebar';
import {
    LayoutGrid,
    Briefcase,
    FileText,
    Sparkles,
    Bookmark,
    User,
    Settings,
    LogOut,
    BriefcaseBusiness,
} from 'lucide-react';

import toast, { Toaster } from 'react-hot-toast';
import { storeVerified } from '../store/isVerifie'
import { useSocketStore } from '../store/socketStore'
import { useGetAccessToken } from '../store/useAccessToken'
import { useGetProfileData } from '../hook/useProfile'

function CandidateLayout() {
    const verify = storeVerified((e) => e.verify)
    const connect = useSocketStore((e) => e.connect)
    const access = useGetAccessToken((e) => e.access)
    const { profile } = useGetProfileData()
    const verifyStatus = profile?.verification_status;

    // Mobile sidebar state
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    useEffect(() => {
        console.log('CandidateLayout - access changed : ', access);
        connect(access);
    }, [access]);

    let menuItems = ''
    if (verifyStatus === 'verified') {
        menuItems = [
            { id: 0, label: 'Dashboard', icon: LayoutGrid, href: '/candidate/dashboard' },
            { id: 5, label: 'Profile', icon: User, href: '/candidate/profile' },
            { id: 2, label: 'My Applications', icon: FileText, href: '/candidate/applications' },
            { id: 2, label: 'Recommended Jobs', icon: BriefcaseBusiness, href: '/candidate/recommended-jobs' },

        ];
    } else {
        menuItems = [
            { id: 0, label: 'Profile', icon: User, href: '/candidate/profile' },
        ];
    }

    return (
        <div className="relative w-full min-h-screen h-screen text-gray-800 bg-gray font-sans overflow-y-hidden">
            <TopNav
                onMenuClick={() => setIsMobileSidebarOpen(true)}
            />
            <section className='flex flex-row w-full h-screen overflow-y-hidden'>
                <Sidebar
                    SettingsPath='/candidate/settings'
                    menuItems={menuItems}
                    isMobileOpen={isMobileSidebarOpen}
                    onMobileClose={() => setIsMobileSidebarOpen(false)}
                />
                <main className='overflow-auto no-scrollbar flex content-center w-full bg-gray-200'>
                    <Outlet />
                    <Toaster />
                </main>
            </section>
        </div>
    );
}

export default CandidateLayout;
