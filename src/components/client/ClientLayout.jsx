import React, { useEffect, useState } from 'react';
import TopNav from '../../components/TopNav';
import Sidebar from '../../components/Sidebar';
import Background from '../../components/Background';
import { motion } from 'framer-motion';
import defaultAvatar from '../../assets/lds.png';
import {
  LayoutDashboard,
  FileText,
  User,
  Settings,
} from 'lucide-react';


const ClientLayout = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [clientData, setClientData] = useState(null);

  useEffect(() => {
    const URL = `${window.location.origin}/api/`;
    const fetchRecruiterData = async () => {
      try {
        const response = await fetch(`${URL}auth/profile`, {
          method: 'GET',
          credentials: 'include',
        });
        if (response.ok) {
          const json = await response.json();
          setClientData(json);
        } else {
          setError('Failed to fetch Client data');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message || 'An error occurred while getting profile data.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecruiterData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#D9D9D9] flex items-center justify-center">
        <div className="text-[#1F325A] text-xl font-semibold">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#D9D9D9] flex items-center justify-center">
        <div className="text-[#E84435] text-xl font-semibold">{error}</div>
      </div>
    );
  }

  const fullName = clientData
    ? `${clientData.first_name} ${clientData.last_name}`
    : 'Client';
  const menuItems = [{ icon: LayoutDashboard, label: 'Dashboard', href: '/client/dashboard' },
  { icon: FileText, label: 'Applications', href: '/client/jobs' },
  { icon: User, label: 'Profile', href: '/client/profile' },
  { icon: Settings, label: 'Settings', href: '/client/settings' },];
  return (
    <div className="relative w-full min-h-screen text-gray-800 bg-[#D9D9D9] font-sans">
      <Background />
      <TopNav name={fullName} role="client" />
      <Sidebar activeHref="/client/profile" menuItems={menuItems} />
    </div>
  );
};

export default ClientLayout;