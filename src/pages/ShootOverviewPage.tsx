import React from 'react';
import {
  Play,
  MapPin,
  Calendar,
  Clock,
  Phone,
  Instagram,
  Navigation,
  CheckSquare,
  Camera,
  Film,
  ShieldCheck,
  Share2,
  Edit,
  ArrowRight,
  Wallet,
  Plus,
  Receipt,
} from 'lucide-react';
import { ShootProject, ActivePage, PaymentRecord } from '../types';
import { calculateProjectProgress } from '../utils/storage';
import { ProgressBar } from '../components/ProgressBar';

interface ShootOverviewPageProps {
  project: ShootProject;
  projectPayments?: PaymentRecord[];
  onNavigate: (page: ActivePage) => void;
  onUpdateStatus: (status: ShootProject['status']) => void;
  onOpenAddPayment?: (projectId: string) => void;
  currencySymbol?: string;
}

export const ShootOverviewPage: React.FC<ShootOverviewPageProps> = ({
  project,
  projectPayments = [],
  onNavigate,
  onUpdateStatus,
  onOpenAddPayment,
  currencySymbol = '₹',
}) => {
  const progress = calculateProjectProgress(project);

  const agreed = project.agreedPrice || 0;
  const advance = project.advancePaid || 0;
  const totalReceivedForThisShoot = projectPayments
    .filter((p) => p.status === 'PAID')
    .reduce((sum, p) => sum + p.amount, 0) || advance;
  const remainingDue = agreed > totalReceivedForThisShoot ? agreed - totalReceivedForThisShoot : 0;

  const getStatusBadge = () => {
    switch (project.status) {
      case 'COMPLETED':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-extrabold tracking-wider bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40">
            COMPLETED ✅
          </span>
        );
      case 'IN PROGRESS':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-extrabold tracking-wider bg-[#FF7A00]/20 text-[#FF7A00] border border-[#FF7A00]/40">
            IN PROGRESS 🎥
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-extrabold tracking-wider bg-white/10 text-[#A7A7B0] border border-white/10">
            NOT STARTED
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Top Banner Card */}
      <div className="bg-[#181A22] rounded-3xl border border-white/10 p-5 sm:p-6 shadow-2xl space-y-4 relative overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-white/5 text-[#FF7A00] border border-white/5">
            {project.category}
          </span>
          {getStatusBadge()}
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            {project.businessName}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#A7A7B0] mt-1.5">
            <span className="flex items-center gap-1 text-[#FF7A00] font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>{project.location} {project.landmark ? `(${project.landmark})` : ''}</span>
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{project.shootDate} at {project.shootTime}</span>
            </span>
          </div>
        </div>

        {/* Action icons bar: Call, Maps, Insta */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/5">
          {project.phoneNumber && (
            <a
              href={`tel:${project.phoneNumber}`}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5 transition active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>{project.contactPerson || project.phoneNumber}</span>
            </a>
          )}

          {project.googleMapsLink && (
            <a
              href={project.googleMapsLink}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5 transition active:scale-95"
            >
              <Navigation className="w-3.5 h-3.5 text-cyan-400" />
              <span>Google Maps</span>
            </a>
          )}

          {project.instagramHandle && (
            <a
              href={`https://instagram.com/${project.instagramHandle.replace('@', '')}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5 transition active:scale-95"
            >
              <Instagram className="w-3.5 h-3.5 text-[#FF3B30]" />
              <span>{project.instagramHandle}</span>
            </a>
          )}
        </div>

        {/* Big Glow Start Shoot Button */}
        <button
          id="btn-overview-start-shoot"
          onClick={() => {
            if (project.status === 'NOT STARTED') {
              onUpdateStatus('IN PROGRESS');
            }
            onNavigate('live-shoot');
          }}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] hover:opacity-95 text-white font-extrabold text-base tracking-wide flex items-center justify-center gap-3 shadow-xl shadow-[#FF3B30]/35 tap-active glow-accent"
        >
          <Play className="w-5 h-5 fill-white" />
          <span>START LIVE SHOOT 🎥</span>
        </button>
      </div>

      {/* OVERALL PROGRESS BAR */}
      <div className="bg-[#181A22] rounded-2xl border border-white/10 p-4 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#A7A7B0] uppercase tracking-wider">Project Progress</span>
          <span className="font-mono font-bold text-white text-sm">{progress.overallPercent}%</span>
        </div>
        <ProgressBar
          current={progress.overallPercent}
          total={100}
          size="md"
          variant={progress.overallPercent === 100 ? 'success' : 'primary'}
        />
      </div>

      {/* SHOOT PAYMENT & INCOME OVERVIEW */}
      <div className="bg-[#181A22] rounded-2xl border border-emerald-500/20 p-4 space-y-3 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Shoot Payment & Commercials
            </h3>
          </div>
          {onOpenAddPayment && (
            <button
              onClick={() => onOpenAddPayment(project.id)}
              className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-1 transition active:scale-95"
            >
              <Plus className="w-3 h-3" /> Record Payment
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-xl bg-[#101216] border border-white/5">
            <span className="text-[10px] text-[#A7A7B0] uppercase font-bold block">Deal Value</span>
            <span className="text-sm sm:text-base font-extrabold text-white">
              {agreed > 0 ? `${currencySymbol}${agreed.toLocaleString()}` : 'Not set'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-[10px] text-emerald-400 uppercase font-bold block">Received</span>
            <span className="text-sm sm:text-base font-extrabold text-emerald-400">
              {currencySymbol}{totalReceivedForThisShoot.toLocaleString()}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FF7A00]/10 border border-[#FF7A00]/20">
            <span className="text-[10px] text-[#FF7A00] uppercase font-bold block">Balance Due</span>
            <span className="text-sm sm:text-base font-extrabold text-[#FF7A00]">
              {currencySymbol}{remainingDue.toLocaleString()}
            </span>
          </div>
        </div>

        {projectPayments.length > 0 && (
          <div className="pt-1 flex items-center justify-between text-xs text-[#A7A7B0] border-t border-white/5">
            <span>{projectPayments.length} payment transaction(s) logged</span>
            <button
              onClick={() => onNavigate('income-tracker')}
              className="text-emerald-400 hover:underline font-semibold"
            >
              View in Income Hub →
            </button>
          </div>
        )}
      </div>

      {/* FOUR MAIN SECTION CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* 1. OWNER DETAILS CARD */}
        <div
          id="card-sec-owner-details"
          onClick={() => onNavigate('owner-details')}
          className="p-5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-amber-500/50 cursor-pointer transition-all tap-active space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
              <CheckSquare className="w-5 h-5" />
            </div>
            <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg">
              {progress.infoDone}/{progress.infoTotal}
            </span>
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition">
              1. OWNER DETAILS
            </h3>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              Rates, offers, timings, best-sellers & promotion focus
            </p>
          </div>
          <ProgressBar
            current={progress.infoDone}
            total={progress.infoTotal}
            variant="info"
            size="sm"
            showNumbers={false}
          />
        </div>

        {/* 2. PHOTO CHECKLIST CARD */}
        <div
          id="card-sec-photo-checklist"
          onClick={() => onNavigate('photo-checklist')}
          className="p-5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-cyan-400/50 cursor-pointer transition-all tap-active space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg">
              {progress.photoDone}/{progress.photoTotal}
            </span>
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition">
              2. PHOTO CHECKLIST
            </h3>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              Exterior, signboard, menu card, food & interior stills
            </p>
          </div>
          <ProgressBar
            current={progress.photoDone}
            total={progress.photoTotal}
            variant="photo"
            size="sm"
            showNumbers={false}
          />
        </div>

        {/* 3. VIDEO CHECKLIST CARD */}
        <div
          id="card-sec-video-checklist"
          onClick={() => onNavigate('video-checklist')}
          className="p-5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-[#FF3B30]/50 cursor-pointer transition-all tap-active space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#FF3B30]/15 text-[#FF3B30] flex items-center justify-center">
              <Film className="w-5 h-5" />
            </div>
            <span className="font-mono text-xs font-bold text-[#FF3B30] bg-[#FF3B30]/10 px-2.5 py-1 rounded-lg">
              {progress.videoDone}/{progress.videoTotal}
            </span>
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-[#FF3B30] transition">
              3. VIDEO CHECKLIST
            </h3>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              High retention reels shots, action prep & hero dishes
            </p>
          </div>
          <ProgressBar
            current={progress.videoDone}
            total={progress.videoTotal}
            variant="video"
            size="sm"
            showNumbers={false}
          />
        </div>

        {/* 4. FINAL CHECK & EXPORT CARD */}
        <div
          id="card-sec-final-check"
          onClick={() => onNavigate('final-check')}
          className="p-5 rounded-2xl bg-[#181A22] border border-white/10 hover:border-[#22C55E]/50 cursor-pointer transition-all tap-active space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#22C55E]/15 text-[#22C55E] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#22C55E] bg-[#22C55E]/10 px-2.5 py-1 rounded-lg">
              {project.finalChecks.filter((f) => f.isChecked).length}/{project.finalChecks.length}
            </span>
          </div>
          <div>
            <h3 className="text-base font-bold text-white group-hover:text-[#22C55E] transition">
              4. FINAL CHECK & EXPORT
            </h3>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              Mandatory items audit, text summary & client copy
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-[#22C55E] font-semibold pt-1">
            <span>Ready for Editor handover</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>
    </div>
  );
};
