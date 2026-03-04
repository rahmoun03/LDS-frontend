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
    Users,
    Settings,
    ThumbsUp,
    UserSearch,
    ListChecks,
    LogOut
} from 'lucide-react';
import { Toaster } from "react-hot-toast";
import { useSocketStore } from '../store/socketStore'
import { useGetAccessToken } from '../store/useAccessToken'
import { getCookieValue } from "@/tools/getCookieValue";

function ClientLayout() {
    const connect = useSocketStore((state) => state.connect)
    const access = useGetAccessToken((state) => state.access)
    
    // Mobile sidebar state
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    const menuItems = [
        { id: 0, label: 'Explore', icon: LayoutGrid, href: '/client/explore' },
        { id: 1, label: 'Request', icon: ListChecks, href: '/client/dashboard' },
        { id: 2, label: 'Liked Profiles', icon: ThumbsUp, href: '/client/savedProfile' },
    ];
    
    useEffect(() => {
        connect(access);
    }, [access]);

    return (
        <div className="relative w-full min-h-screen h-screen text-gray-800 bg-gray font-sans overflow-y-hidden">
            <TopNav onMenuClick={() => setIsMobileSidebarOpen(true)} />
            <Toaster />
            <section className='flex flex-row w-full h-screen overflow-y-hidden'>
                <Sidebar 
                    SettingsPath='/client/settings' 
                    menuItems={menuItems}
                    isMobileOpen={isMobileSidebarOpen}
                    onMobileClose={() => setIsMobileSidebarOpen(false)}
                />
                <main className='overflow-auto no-scrollbar flex content-center w-full bg-gray-200'>
                    <Outlet />
                </main>
            </section>
        </div>
    );
}

export default ClientLayout;
