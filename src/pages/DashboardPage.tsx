import React from 'react';
import {
  PlusCircle,
  Play,
  ListChecks,
  Building2,
  FolderGit2,
  Sparkles,
  Camera,
  Film,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Wallet,
  CreditCard,
  Plus,
} from 'lucide-react';
import { ShootProject, ActivePage, PaymentRecord } from '../types';
import {
  calculateProjectProgress,
  formatLastUpdated,
  getNextIncompleteVideoIndex,
  calculateIncomeMetrics,
} from '../utils/storage';
import { ShootCard } from '../components/ShootCard';
import { ProgressBar } from '../components/ProgressBar';

interface DashboardPageProps {
  activeProject: ShootProject | null;
  allProjects: ShootProject[];
  payments?: PaymentRecord[];
  onNavigate: (page: ActivePage) => void;
  onSelectProject: (project: ShootProject) => void;
  onOpenRules: () => void;
  onOpenAiAssist: () => void;
  onOpenAddPayment?: () => void;
  onDeleteProject?: (projectId: string) => void;
  currencySymbol?: string;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  activeProject,
  allProjects,
  payments = [],
  onNavigate,
  onSelectProject,
  onOpenRules,
  onOpenAiAssist,
  onOpenAddPayment,
  onDeleteProject,
  currencySymbol = '₹',
}) => {
  // If activeProject is null, use the most recent project or create new
  const currentShoot = activeProject || allProjects[0] || null;
  const progress = currentShoot
    ? calculateProjectProgress(currentShoot)
    : { infoDone: 0, infoTotal: 0, photoDone: 0, photoTotal: 0, videoDone: 0, videoTotal: 0, overallPercent: 0 };

  const nextShotNumber = currentShoot ? getNextIncompleteVideoIndex(currentShoot) + 1 : 1;
  const totalVideoShots = currentShoot?.videos?.length || 0;

  // Split projects into Active/Recent and Completed
  const inProgressProjects = allProjects.filter((p) => p.status !== 'COMPLETED');
  const completedProjects = allProjects.filter((p) => p.status === 'COMPLETED');

  const incomeMetrics = calculateIncomeMetrics(payments);

  return (
    <div className="space-y-6 pb-28">
      {/* Top Header Banner */}
      <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-['Plus_Jakarta_Sans']">
            PROMO SHOOT ASSISTANT
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#FF7A00] mt-0.5">
            “Shoot smart. Don't forget a thing.”
          </p>
        </div>

        {/* Quick New Shoot Desktop/Mobile CTA */}
        <button
          onClick={() => onNavigate('create-shoot')}
          className="self-start sm:self-auto px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-[#FF3B30]/25 hover:opacity-95 active:scale-95 transition cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Shoot Plan</span>
        </button>
      </div>

      {/* Responsive Bento Grid: 2-Columns on Laptop (lg:), 1-Column on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: ACTIVE SHOOT, PROGRESS & RECENT PROJECTS (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* TODAY'S SHOOT / ACTIVE PROJECT CARD */}
          {currentShoot ? (
            <section className="space-y-2">
              <ShootCard
                project={currentShoot}
                onStartShoot={() => {
                  onSelectProject(currentShoot);
                  onNavigate('live-shoot');
                }}
                onViewDetails={() => {
                  onSelectProject(currentShoot);
                  onNavigate('shoot-overview');
                }}
                onDeleteProject={onDeleteProject}
                isToday={true}
              />
            </section>
          ) : (
            <div className="p-6 rounded-2xl bg-[#181A22] border border-white/10 text-center space-y-3 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-white/5 mx-auto flex items-center justify-center text-[#FF3B30]">
                <Film className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">No Active Shoot Selected</h3>
              <p className="text-xs text-[#A7A7B0] max-w-xs mx-auto">
                Create a new client shoot or pick from your past projects library to start tracking.
              </p>
              <button
                onClick={() => onNavigate('create-shoot')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-xs shadow-lg shadow-[#FF3B30]/30 cursor-pointer active:scale-95 transition"
              >
                Create New Shoot 🚀
              </button>
            </div>
          )}

          {/* 📊 SHOOT PROGRESS BREAKDOWN CARD */}
          {currentShoot && (
            <section className="bg-[#181A22] rounded-2xl border border-white/10 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
                  <span>📊 SHOOT PROGRESS</span>
                </h3>
                <span
                  className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-md ${
                    progress.overallPercent === 100
                      ? 'bg-[#22C55E]/15 text-[#22C55E]'
                      : 'bg-[#FF7A00]/15 text-[#FF7A00]'
                  }`}
                >
                  {progress.overallPercent === 100 ? '100% Completed 🎉' : `${progress.overallPercent}% Completed`}
                </span>
              </div>

              <div className="space-y-3.5">
                {/* Overall */}
                <div>
                  <ProgressBar
                    label="Overall Completion"
                    current={progress.overallPercent}
                    total={100}
                    size="lg"
                    variant={progress.overallPercent === 100 ? 'success' : 'primary'}
                    showPercentage={true}
                    showNumbers={false}
                  />
                </div>

                {/* Sub progress tracks */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {/* Information Progress */}
                  <div
                    onClick={() => onNavigate('owner-details')}
                    className="bg-[#12131A] p-3 rounded-xl border border-white/5 hover:border-amber-500/40 cursor-pointer transition space-y-1.5"
                  >
                    <ProgressBar
                      label="📋 Information"
                      current={progress.infoDone}
                      total={progress.infoTotal}
                      variant="info"
                      size="sm"
                    />
                  </div>

                  {/* Photos Progress */}
                  <div
                    onClick={() => onNavigate('photo-checklist')}
                    className="bg-[#12131A] p-3 rounded-xl border border-white/5 hover:border-cyan-500/40 cursor-pointer transition space-y-1.5"
                  >
                    <ProgressBar
                      label="📸 Photos"
                      current={progress.photoDone}
                      total={progress.photoTotal}
                      variant="photo"
                      size="sm"
                    />
                  </div>

                  {/* Videos Progress */}
                  <div
                    onClick={() => onNavigate('video-checklist')}
                    className="bg-[#12131A] p-3 rounded-xl border border-white/5 hover:border-[#FF3B30]/40 cursor-pointer transition space-y-1.5"
                  >
                    <ProgressBar
                      label="🎥 Videos"
                      current={progress.videoDone}
                      total={progress.videoTotal}
                      variant="video"
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* RECENT SHOOTS (IN PROGRESS / ACTIVE) */}
          {inProgressProjects.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A7A7B0] flex items-center gap-1.5">
                  <span>ACTIVE & RECENT SHOOTS</span>
                  <span className="px-1.5 py-0.2 rounded bg-white/10 text-white font-mono text-[10px]">
                    {inProgressProjects.length}
                  </span>
                </h3>
                <button
                  onClick={() => onNavigate('past-shoots')}
                  className="text-xs font-bold text-[#FF7A00] hover:underline cursor-pointer"
                >
                  View All
                </button>
              </div>

              <div className="space-y-3">
                {inProgressProjects.map((p) => {
                  const pProgress = calculateProjectProgress(p);
                  const pNextIndex = getNextIncompleteVideoIndex(p);
                  const pIsActive = currentShoot?.id === p.id;

                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        onSelectProject(p);
                        onNavigate('shoot-overview');
                      }}
                      className={`p-4 rounded-2xl bg-[#181A22] border transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        pIsActive
                          ? 'border-[#FF3B30]/50 ring-1 ring-[#FF3B30]/30 shadow-lg shadow-[#FF3B30]/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-[#FF7A00] border border-white/5">
                            {p.category}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                              p.status === 'IN PROGRESS'
                                ? 'bg-[#FF7A00]/15 text-[#FF7A00]'
                                : 'bg-white/5 text-[#A7A7B0]'
                            }`}
                          >
                            {p.status === 'IN PROGRESS' ? '🟠 IN PROGRESS' : '🔴 NOT STARTED'}
                          </span>
                        </div>

                        <h4 className="text-base font-extrabold text-white">{p.businessName}</h4>

                        <div className="flex items-center gap-3 text-xs text-[#A7A7B0]">
                          <span className="flex items-center gap-1 text-[#FF7A00]">
                            <MapPin className="w-3 h-3" />
                            <span>{p.location || 'Location not set'}</span>
                          </span>
                          <span>•</span>
                          <span>Last updated: {formatLastUpdated(p.updatedAt || p.createdAt)}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <div className="text-right">
                          <span className="text-xs font-mono font-bold text-white block">
                            {pProgress.overallPercent}%
                          </span>
                          <span className="text-[10px] text-[#A7A7B0]">
                            {pProgress.totalCompleted}/{pProgress.totalItems} done
                          </span>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(p);
                            onNavigate('live-shoot');
                          }}
                          className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white text-xs font-bold flex items-center gap-1 shadow-md tap-active cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Shot {pNextIndex + 1}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* COMPLETED SHOOTS */}
          {completedProjects.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A7A7B0] flex items-center gap-1.5">
                  <span>COMPLETED SHOOTS</span>
                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-[#22C55E] font-mono text-[10px]">
                    {completedProjects.length}
                  </span>
                </h3>
                <button
                  onClick={() => onNavigate('past-shoots')}
                  className="text-xs font-bold text-[#22C55E] hover:underline cursor-pointer"
                >
                  View All
                </button>
              </div>

              <div className="space-y-2.5">
                {completedProjects.map((p) => {
                  const pProgress = calculateProjectProgress(p);

                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        onSelectProject(p);
                        onNavigate('shoot-overview');
                      }}
                      className="p-4 rounded-2xl bg-[#181A22] border border-white/10 hover:border-emerald-500/30 transition cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-[#FF7A00]">
                            {p.category}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#22C55E]/15 text-[#22C55E] flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            COMPLETED
                          </span>
                        </div>

                        <h4 className="text-sm sm:text-base font-extrabold text-white">{p.businessName}</h4>
                        <p className="text-xs text-[#A7A7B0]">
                          {p.location} • {pProgress.videoTotal} Videos, {pProgress.photoTotal} Photos, {pProgress.infoTotal} Details
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(p);
                            onNavigate('shoot-overview');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold border border-white/10 cursor-pointer"
                        >
                          Summary
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN: QUICK ACTIONS, INCOME SUMMARY & PRO RULES (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          {/* ⚡ QUICK ACTIONS */}
          <section className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A7A7B0] px-1">
              ⚡ QUICK ACTIONS
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              {/* New Shoot */}
              <button
                id="qa-new-shoot"
                onClick={() => onNavigate('create-shoot')}
                className="p-3.5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-[#FF3B30]/50 hover:bg-[#1E202B] transition-all text-left tap-active flex flex-col justify-between h-28 group cursor-pointer shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF3B30] to-[#FF7A00] flex items-center justify-center text-white shadow-md shadow-[#FF3B30]/20">
                  <PlusCircle className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-[#FF7A00] transition">
                    New Shoot
                  </span>
                  <span className="block text-[10px] text-[#A7A7B0]">
                    Auto shot list
                  </span>
                </div>
              </button>

              {/* Continue Shoot */}
              <button
                id="qa-continue-shoot"
                onClick={() => {
                  if (currentShoot) {
                    onSelectProject(currentShoot);
                    onNavigate('live-shoot');
                  } else {
                    onNavigate('create-shoot');
                  }
                }}
                className="p-3.5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-[#FF7A00]/50 hover:bg-[#1E202B] transition-all text-left tap-active flex flex-col justify-between h-28 group cursor-pointer shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-[#222530] text-[#FF7A00] border border-[#FF7A00]/30 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-[#FF7A00] transition">
                    Continue Shoot
                  </span>
                  <span className="block text-[10px] text-[#A7A7B0]">
                    {currentShoot?.status === 'COMPLETED'
                      ? 'All shots completed'
                      : `Shot ${nextShotNumber} of ${totalVideoShots}`}
                  </span>
                </div>
              </button>

              {/* Shot Checklist */}
              <button
                id="qa-shot-checklist"
                onClick={() => {
                  if (currentShoot) onSelectProject(currentShoot);
                  onNavigate('video-checklist');
                }}
                className="p-3.5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-cyan-400/40 hover:bg-[#1E202B] transition-all text-left tap-active flex flex-col justify-between h-28 group cursor-pointer shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-[#222530] text-cyan-400 border border-cyan-400/30 flex items-center justify-center">
                  <Film className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition">
                    Shot Checklist
                  </span>
                  <span className="block text-[10px] text-[#A7A7B0]">
                    Photos & video list
                  </span>
                </div>
              </button>

              {/* Business Details */}
              <button
                id="qa-business-details"
                onClick={() => {
                  if (currentShoot) onSelectProject(currentShoot);
                  onNavigate('owner-details');
                }}
                className="p-3.5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-amber-400/50 hover:bg-[#1E202B] transition-all text-left tap-active flex flex-col justify-between h-28 group cursor-pointer shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-[#222530] text-amber-400 border border-amber-400/30 flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 transition">
                    Owner Details
                  </span>
                  <span className="block text-[10px] text-[#A7A7B0]">
                    Interview & rates
                  </span>
                </div>
              </button>

              {/* Income Tracker */}
              <button
                id="qa-income-tracker"
                onClick={() => onNavigate('income-tracker')}
                className="p-3.5 rounded-2xl bg-[#181A22] border border-emerald-500/30 hover:border-emerald-400 hover:bg-[#1E202B] transition-all text-left tap-active flex flex-col justify-between h-28 group cursor-pointer shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-emerald-400 group-hover:text-emerald-300 transition">
                    Income & Ledger
                  </span>
                  <span className="block text-[10px] text-[#A7A7B0]">
                    {currencySymbol}{incomeMetrics.totalReceived.toLocaleString()} received
                  </span>
                </div>
              </button>

              {/* Smart AI Assist */}
              <button
                id="qa-smart-ai"
                onClick={onOpenAiAssist}
                className="p-3.5 rounded-2xl bg-[#181A22] border border-[#FF7A00]/30 hover:border-[#FF7A00] hover:bg-[#1E202B] transition-all text-left tap-active flex flex-col justify-between h-28 group cursor-pointer shadow-md"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF3B30] to-[#FF7A00] text-white flex items-center justify-center shadow-md shadow-[#FF7A00]/20">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-[#FF7A00] group-hover:text-white transition">
                    Smart AI Assist
                  </span>
                  <span className="block text-[10px] text-[#A7A7B0]">
                    Generate shot plan
                  </span>
                </div>
              </button>
            </div>
          </section>

          {/* 💰 INCOME & EARNINGS OVERVIEW WIDGET */}
          <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#181A22] to-[#12141C] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                    Income & Collections
                  </h3>
                  <p className="text-[11px] text-[#A7A7B0]">
                    {payments.length} txns • {incomeMetrics.accountBreakdown.length} receivers
                  </p>
                </div>
              </div>

              <button
                onClick={() => onNavigate('income-tracker')}
                className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 hover:underline cursor-pointer"
              >
                Full Ledger <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Numbers Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <span className="text-[10px] uppercase font-bold text-emerald-400">Total Received</span>
                <p className="text-base sm:text-lg font-black text-emerald-400">
                  {currencySymbol}{incomeMetrics.totalReceived.toLocaleString()}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#FF7A00]/10 border border-[#FF7A00]/20">
                <span className="text-[10px] uppercase font-bold text-[#FF7A00]">Pending</span>
                <p className="text-base sm:text-lg font-black text-[#FF7A00]">
                  {currencySymbol}{incomeMetrics.totalPending.toLocaleString()}
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <span className="text-[10px] uppercase font-bold text-blue-400">This Month</span>
                <p className="text-base sm:text-lg font-black text-blue-300">
                  {currencySymbol}{incomeMetrics.thisMonthReceived.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Top Receivers snippet */}
            {incomeMetrics.accountBreakdown.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] uppercase font-bold text-[#A7A7B0]">Received by:</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {incomeMetrics.accountBreakdown.slice(0, 4).map((acc) => (
                    <div
                      key={acc.account}
                      className="px-2.5 py-1.5 rounded-lg bg-[#101216] border border-white/5 flex items-center justify-between text-xs"
                    >
                      <span className="text-[11px] text-white/80 truncate">👤 {acc.account}</span>
                      <span className="font-bold text-emerald-400 text-[11px] shrink-0 ml-1">
                        {currencySymbol}{acc.total.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Button */}
            {onOpenAddPayment && (
              <button
                onClick={onOpenAddPayment}
                className="w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-98 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> + Record New Payment
              </button>
            )}
          </section>

          {/* Pro Creator Rules Quick Card */}
          <div
            onClick={onOpenRules}
            className="p-4 rounded-2xl bg-gradient-to-r from-white/5 to-[#FF3B30]/10 border border-white/10 hover:border-[#FF3B30]/30 cursor-pointer transition flex items-center justify-between gap-3 group shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FF3B30]/20 text-[#FF3B30] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#FF7A00] transition">
                  Creator Rules (9:16 • 4K • 5–8s)
                </h4>
                <p className="text-[11px] text-[#A7A7B0]">
                  Essential checklist & privacy guidelines
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#A7A7B0] group-hover:text-white group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>
    </div>
  );
};
