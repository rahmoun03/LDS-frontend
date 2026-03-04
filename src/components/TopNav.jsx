import NotificationButton from "./NotificationButton";
import UserProfile from "./UserProfile";
import { Menu } from 'lucide-react';

const TopNav = ({ onMenuClick }) => {
    console.log('TopNave mounted !!');
    
    const Header = () => (
        <div className="px-6 py-4 flex items-center gap-4">
            {/* Hamburger Menu Button - Only visible on mobile */}
            <button
                onClick={onMenuClick}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Open menu"
            >
                <Menu size={24} className="text-gray-700" />
            </button>
            
            <span className="font-['audiowide'] text-2xl tracking-tight hidden lg:inline-block">
                <span className="text-[#1F325A]">Hive</span>
                <span className="text-primary-500">X</span>
                <span className="text-[#1F325A]">perience</span>
            </span>
        </div>
    );

    return (
        <header className="bg-white border-b-1 border-[#D8D8D8] w-full sticky top-0 z-10 text-gray-800 font-sans">
            <div className="w-full px-6 flex justify-between items-center">
                <Header />
                <div className="flex items-center gap-6 mr-5">
                    <NotificationButton />
                    <UserProfile />
                </div>
            </div>
        </header>
    );
};

export default TopNav;
