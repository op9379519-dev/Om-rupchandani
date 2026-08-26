import React from 'react';
import { Home, FolderGit2, Video, Wallet, Settings } from 'lucide-react';
import { ActivePage, ShootProject } from '../types';

interface BottomNavigationProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  activeProject?: ShootProject | null;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activePage,
  onNavigate,
  activeProject,
}) => {
  const isShootActive =
    activePage === 'shoot-overview' ||
    activePage === 'live-shoot' ||
    activePage === 'owner-details' ||
    activePage === 'photo-checklist' ||
    activePage === 'video-checklist' ||
    activePage === 'final-check';

  const handleShootClick = () => {
    if (activeProject) {
      // If project exists, go to live shoot mode or shoot overview
      onNavigate(activePage === 'live-shoot' ? 'shoot-overview' : 'shoot-overview');
    } else {
      onNavigate('create-shoot');
    }
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-nav pb-[env(safe-area-inset-bottom,12px)] pt-2 px-3 border-t border-white/10 shadow-2xl backdrop-blur-2xl">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {/* Home */}
        <button
          id="nav-home-btn"
          onClick={() => onNavigate('dashboard')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all tap-active cursor-pointer ${
            activePage === 'dashboard'
              ? 'text-[#FF3B30] font-black'
              : 'text-[#A7A7B0] hover:text-white'
          }`}
          aria-label="Home Dashboard"
        >
          <Home className={`w-5 h-5 mb-1 ${activePage === 'dashboard' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] tracking-tight font-medium">Home</span>
        </button>

        {/* Projects */}
        <button
          id="nav-projects-btn"
          onClick={() => onNavigate('past-shoots')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all tap-active cursor-pointer ${
            activePage === 'past-shoots'
              ? 'text-[#FF3B30] font-black'
              : 'text-[#A7A7B0] hover:text-white'
          }`}
          aria-label="Past Shoots & Projects"
        >
          <FolderGit2 className={`w-5 h-5 mb-1 ${activePage === 'past-shoots' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] tracking-tight font-medium">Shoots</span>
        </button>

        {/* Live Shoot Action - Hero Accent Center Button */}
        <button
          id="nav-shoot-mode-btn"
          onClick={handleShootClick}
          className={`flex flex-col items-center justify-center py-1 px-2 -mt-4 rounded-2xl transition-all tap-active cursor-pointer ${
            isShootActive
              ? 'text-white'
              : 'text-[#A7A7B0] hover:text-white'
          }`}
          aria-label="Shoot Mode"
        >
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
              isShootActive
                ? 'bg-gradient-to-tr from-[#FF3B30] to-[#FF7A00] text-white glow-accent scale-105 ring-2 ring-[#FF3B30]/50'
                : 'bg-[#181A22] text-[#FF3B30] border border-[#FF3B30]/30 hover:border-[#FF3B30]'
            }`}
          >
            <Video className="w-6 h-6 fill-current" />
          </div>
          <span className={`text-[10px] mt-0.5 font-bold ${isShootActive ? 'text-[#FF7A00]' : 'text-[#A7A7B0]'}`}>
            Live Shoot
          </span>
        </button>

        {/* Income / Earnings */}
        <button
          id="nav-income-btn"
          onClick={() => onNavigate('income-tracker')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all tap-active cursor-pointer ${
            activePage === 'income-tracker'
              ? 'text-emerald-400 font-black'
              : 'text-[#A7A7B0] hover:text-white'
          }`}
          aria-label="Income and Payment Tracker"
        >
          <Wallet className={`w-5 h-5 mb-1 ${activePage === 'income-tracker' ? 'stroke-[2.5] text-emerald-400' : 'stroke-[1.8]'}`} />
          <span className={`text-[10px] tracking-tight font-medium ${activePage === 'income-tracker' ? 'text-emerald-400 font-bold' : ''}`}>Income</span>
        </button>

        {/* Settings */}
        <button
          id="nav-settings-btn"
          onClick={() => onNavigate('settings')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all tap-active cursor-pointer ${
            activePage === 'settings'
              ? 'text-white font-black'
              : 'text-[#A7A7B0] hover:text-white'
          }`}
          aria-label="Settings"
        >
          <Settings className={`w-5 h-5 mb-1 ${activePage === 'settings' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] tracking-tight font-medium">Settings</span>
        </button>
      </div>
    </nav>
  );
};

