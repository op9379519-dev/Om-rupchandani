import React from 'react';
import {
  ArrowLeft,
  Sparkles,
  Film,
  ShieldAlert,
  Home,
  FolderGit2,
  Video,
  Wallet,
  Settings,
  PlusCircle,
} from 'lucide-react';
import { ActivePage, ShootProject } from '../types';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  activeProject?: ShootProject | null;
  onOpenRules?: () => void;
  onOpenAiAssist?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  activeProject,
  onOpenRules,
  onOpenAiAssist,
}) => {
  const isSubPage =
    activePage !== 'dashboard' &&
    activePage !== 'past-shoots' &&
    activePage !== 'income-tracker' &&
    activePage !== 'settings' &&
    activePage !== 'create-shoot';

  const isLiveOrShootMode =
    activePage === 'shoot-overview' ||
    activePage === 'live-shoot' ||
    activePage === 'owner-details' ||
    activePage === 'photo-checklist' ||
    activePage === 'video-checklist' ||
    activePage === 'final-check';

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard':
        return 'PROMO SHOOT ASSISTANT';
      case 'create-shoot':
        return 'NEW SHOOT';
      case 'shoot-overview':
        return activeProject?.businessName || 'SHOOT OVERVIEW';
      case 'owner-details':
        return 'OWNER DETAILS';
      case 'photo-checklist':
        return 'PHOTO CHECKLIST';
      case 'video-checklist':
        return 'VIDEO SHOT LIST';
      case 'live-shoot':
        return 'LIVE SHOOT MODE';
      case 'final-check':
        return 'FINAL VERIFICATION';
      case 'past-shoots':
        return 'PAST SHOOTS';
      case 'income-tracker':
        return 'INCOME & LEDGER';
      case 'settings':
        return 'SETTINGS';
      default:
        return 'PROMO SHOOT ASSISTANT';
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-nav border-b border-white/10 px-3 sm:px-6 py-2.5 sm:py-3 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-6">
        {/* Left Side: Brand Logo or Back Button */}
        <div className="flex items-center gap-2.5 min-w-0">
          {isSubPage ? (
            <button
              id="header-back-button"
              onClick={() => onNavigate('shoot-overview')}
              className="p-2 -ml-1 sm:ml-0 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 text-white/80 transition flex items-center justify-center cursor-pointer border border-white/5"
              aria-label="Back to Shoot Overview"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
          ) : activePage === 'create-shoot' ? (
            <button
              id="header-back-dash-button"
              onClick={() => onNavigate('dashboard')}
              className="p-2 -ml-1 sm:ml-0 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 text-white/80 transition flex items-center justify-center cursor-pointer border border-white/5"
              aria-label="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
          ) : (
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-[#FF3B30] to-[#FF7A00] flex items-center justify-center shrink-0 shadow-md shadow-[#FF3B30]/30 group-hover:scale-105 transition">
                <Film className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="hidden lg:block">
                <span className="text-xs font-black tracking-wider uppercase text-white block">
                  Promo Shoot
                </span>
                <span className="text-[10px] text-[#FF7A00] font-bold block -mt-0.5">
                  Assistant Pro
                </span>
              </div>
            </button>
          )}

          {/* Dynamic Breadcrumbs / Mobile Page Title */}
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-black tracking-tight text-white truncate flex items-center gap-1.5 font-['Plus_Jakarta_Sans']">
              {getPageTitle()}
            </h1>
            {activePage === 'dashboard' ? (
              <p className="text-[10px] sm:text-[11px] font-medium text-[#A7A7B0] truncate tracking-tight">
                Shoot smart. Don't forget a thing.
              </p>
            ) : activeProject && isSubPage ? (
              <p className="text-[10px] sm:text-[11px] text-[#FF7A00] font-medium truncate flex items-center gap-1">
                <span>📍</span> {activeProject.location}
              </p>
            ) : null}
          </div>
        </div>

        {/* Center: Desktop Navigation Bar (Visible on Laptop & Desktop screens >= md) */}
        <nav className="hidden md:flex items-center gap-1 bg-[#12131A]/90 p-1 rounded-2xl border border-white/10 shadow-inner">
          {/* Dashboard */}
          <button
            onClick={() => onNavigate('dashboard')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activePage === 'dashboard'
                ? 'bg-white/15 text-white shadow-sm'
                : 'text-[#A7A7B0] hover:text-white hover:bg-white/5'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          {/* Shoots */}
          <button
            onClick={() => onNavigate('past-shoots')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activePage === 'past-shoots'
                ? 'bg-[#FF3B30]/20 text-[#FF3B30] border border-[#FF3B30]/30 shadow-sm'
                : 'text-[#A7A7B0] hover:text-white hover:bg-white/5'
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Shoots</span>
          </button>

          {/* Live Shoot */}
          <button
            onClick={() => {
              if (activeProject) {
                onNavigate('live-shoot');
              } else {
                onNavigate('create-shoot');
              }
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              isLiveOrShootMode
                ? 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white shadow-md shadow-[#FF3B30]/20'
                : 'text-[#A7A7B0] hover:text-white hover:bg-white/5'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Live Shoot</span>
            {isLiveOrShootMode && (
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            )}
          </button>

          {/* Income Tracker */}
          <button
            onClick={() => onNavigate('income-tracker')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activePage === 'income-tracker'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
                : 'text-[#A7A7B0] hover:text-emerald-300 hover:bg-white/5'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Income & Ledger</span>
          </button>

          {/* Settings */}
          <button
            onClick={() => onNavigate('settings')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activePage === 'settings'
                ? 'bg-white/15 text-white shadow-sm'
                : 'text-[#A7A7B0] hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Settings</span>
          </button>
        </nav>

        {/* Right Side: Quick Action Helpers */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Desktop "New Shoot" Quick Button */}
          <button
            onClick={() => onNavigate('create-shoot')}
            className="hidden sm:flex px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-xs items-center gap-1.5 shadow-md shadow-[#FF3B30]/20 hover:opacity-95 active:scale-95 transition cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ New Shoot</span>
          </button>

          {onOpenAiAssist && (
            <button
              id="header-ai-assist-btn"
              onClick={onOpenAiAssist}
              className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-[#FF3B30]/20 to-[#FF7A00]/20 border border-[#FF7A00]/40 text-[#FF7A00] hover:text-white hover:bg-gradient-to-r hover:from-[#FF3B30] hover:to-[#FF7A00] text-xs font-bold flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              title="AI Shoot Assist"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI Assist</span>
            </button>
          )}

          {onOpenRules && (
            <button
              id="header-rules-btn"
              onClick={onOpenRules}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#A7A7B0] hover:text-white text-xs font-medium flex items-center justify-center transition active:scale-95 border border-white/5 cursor-pointer"
              title="Recording Rules & Privacy"
              aria-label="Recording Rules & Privacy"
            >
              <ShieldAlert className="w-4 h-4 text-[#FF3B30]" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
