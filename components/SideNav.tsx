import React from 'react';
import { TelegramIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon, ChevronRightIcon, DiamondIcon } from './icons';

interface SideNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const NavLink: React.FC<{ icon: React.ReactNode; text: string; badge?: string; href: string; }> = ({ icon, text, badge, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 hover:bg-gray-200/50 rounded-lg transition-colors">
        <div className="flex items-center gap-4">
            {icon}
            <span className="font-medium text-gray-700">{text}</span>
        </div>
        <div className="flex items-center gap-2">
            {badge && <span className="bg-yellow-300 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-md">{badge}</span>}
            <ChevronRightIcon className="w-5 h-5 text-gray-400" />
        </div>
    </a>
);

export const SideNav: React.FC<SideNavProps> = ({ isOpen, onClose }) => {
  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} aria-hidden={!isOpen}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} tabIndex={-1}></div>
      
      {/* Drawer */}
      <div 
        className={`absolute top-0 left-0 h-full w-80 max-w-[85vw] bg-gray-100 shadow-xl transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Main Menu"
      >
        {/* Header */}
        <div className="p-4 border-b bg-white">
          <h2 className="text-2xl font-bold text-gray-800">MG Anurag</h2>
          <p className="text-sm text-gray-500">Your Learning Partner</p>
        </div>
        {/* Links */}
        <nav className="p-4 space-y-4">
           <div className="bg-white rounded-xl shadow-sm p-1">
             <NavLink 
                icon={<DiamondIcon className="w-6 h-6 text-cyan-500"/>} 
                text="Donate me" 
                href="upi://pay?pa=mgskull477@okhdfcbank" 
                badge="New" 
              />
          </div>
          <div className="bg-white rounded-xl shadow-sm p-1">
            <NavLink icon={<TelegramIcon className="w-6 h-6 text-[#2AABEE]"/>} text="Join Telegram Channel" href="https://t.me/Branurag" />
            <NavLink icon={<InstagramIcon className="w-6 h-6 text-[#E4405F]"/>} text="Follow me on Instagram" href="https://www.instagram.com/anuragyadav_92?igsh=azFsOGF0YjY0Z3M=" />
            <NavLink icon={<WhatsAppIcon className="w-6 h-6 text-[#25D366]"/>} text="Join WhatsApp Channel" href="https://whatsapp.com/channel/0029Vb6vgg7HFxP98Yd1qN3N" />
            <NavLink icon={<TelegramIcon className="w-6 h-6 text-[#2AABEE]"/>} text="Lecture Downloader Group" href="#" />
            <NavLink icon={<YouTubeIcon className="w-6 h-6 text-red-600"/>} text="Subscribe me on YouTube" href="https://youtube.com/@anurag_12th?si=2-BcS4M8MpS8R9oo" />
          </div>
        </nav>
      </div>
    </div>
  );
};