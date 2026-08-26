import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Check,
  Copy,
  Share2,
  Download,
  CheckCircle2,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  Printer,
  FileCheck,
} from 'lucide-react';
import { ShootProject, ActivePage } from '../types';
import { calculateProjectProgress } from '../utils/storage';
import {
  generateShootSummaryText,
  copyToClipboard,
  downloadProjectJson,
} from '../utils/export';
import { ProgressBar } from '../components/ProgressBar';

interface FinalCheckPageProps {
  project: ShootProject;
  onNavigate: (page: ActivePage) => void;
  onToggleFinalCheck: (id: string) => void;
  onMarkAllFinalChecks: () => void;
  onUpdateStatus: (status: ShootProject['status']) => void;
}

export const FinalCheckPage: React.FC<FinalCheckPageProps> = ({
  project,
  onNavigate,
  onToggleFinalCheck,
  onMarkAllFinalChecks,
  onUpdateStatus,
}) => {
  const [copySuccess, setCopySuccess] = useState(false);
  const [showExportSummary, setShowExportSummary] = useState(false);
  const confettiFiredRef = useRef(false);

  const progress = calculateProjectProgress(project);
  const allFinalChecked = project.finalChecks.every((item) => item.isChecked);
  const isShootComplete =
    progress.overallPercent >= 90 || project.status === 'COMPLETED' || allFinalChecked;

  // Trigger celebration confetti when 100% completed (once)
  useEffect(() => {
    if (allFinalChecked && !confettiFiredRef.current) {
      confettiFiredRef.current = true;
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF3B30', '#FF7A00', '#22C55E', '#FFFFFF'],
        });
      } catch (err) {
        console.log('Confetti error:', err);
      }
    }
  }, [allFinalChecked]);

  const summaryText = generateShootSummaryText(project);

  const handleCopySummary = async () => {
    const ok = await copyToClipboard(summaryText);
    if (ok) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(summaryText)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Header Banner */}
      <div className="bg-[#181A22] rounded-3xl border border-white/10 p-5 sm:p-6 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
              FINAL VERIFICATION & EXPORT
            </h1>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              Ensure no crucial promotion assets are missing before leaving the venue
            </p>
          </div>
          {allFinalChecked ? (
            <span className="text-xs font-extrabold bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40 px-3 py-1 rounded-xl">
              100% READY ✅
            </span>
          ) : (
            <button
              onClick={onMarkAllFinalChecks}
              className="text-xs font-bold text-[#FF7A00] hover:underline bg-[#FF7A00]/10 px-2.5 py-1 rounded-lg"
            >
              Check All ✓
            </button>
          )}
        </div>

        {/* 3 Metrics summary */}
        <div className="grid grid-cols-3 gap-2.5 pt-2">
          <div className="bg-[#101117] p-3 rounded-xl border border-white/5 text-center">
            <span className="text-[10px] uppercase font-bold text-amber-400 block">Information</span>
            <span className="font-mono text-sm font-bold text-white">
              {progress.infoDone}/{progress.infoTotal} {progress.infoDone === progress.infoTotal ? '✅' : ''}
            </span>
          </div>

          <div className="bg-[#101117] p-3 rounded-xl border border-white/5 text-center">
            <span className="text-[10px] uppercase font-bold text-cyan-400 block">Photos</span>
            <span className="font-mono text-sm font-bold text-white">
              {progress.photoDone}/{progress.photoTotal} {progress.photoDone === progress.photoTotal ? '✅' : ''}
            </span>
          </div>

          <div className="bg-[#101117] p-3 rounded-xl border border-white/5 text-center">
            <span className="text-[10px] uppercase font-bold text-[#FF3B30] block">Videos</span>
            <span className="font-mono text-sm font-bold text-white">
              {progress.videoDone}/{progress.videoTotal} {progress.videoDone === progress.videoTotal ? '✅' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* 🚨 DON'T FORGET CHECKLIST */}
      <section className="bg-[#181A22] rounded-3xl border border-white/10 p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#FF3B30] flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            <span>🚨 DON'T FORGET CHECKLIST</span>
          </h3>
          <span className="text-xs font-mono font-bold text-white">
            {project.finalChecks.filter((f) => f.isChecked).length}/{project.finalChecks.length} Verified
          </span>
        </div>

        <div className="space-y-2">
          {project.finalChecks.map((item) => (
            <div
              key={item.id}
              onClick={() => onToggleFinalCheck(item.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 tap-active ${
                item.isChecked
                  ? 'bg-[#12131A] border-[#22C55E]/40 text-white'
                  : 'bg-[#101117] border-white/10 text-white/80 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                    item.isChecked
                      ? 'bg-[#22C55E] text-black font-extrabold shadow-sm'
                      : 'border border-white/20 text-transparent'
                  }`}
                >
                  {item.isChecked ? '✓' : ''}
                </div>
                <span className="text-xs sm:text-sm font-semibold">{item.label}</span>
              </div>

              <span
                className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                  item.isChecked ? 'text-[#22C55E] bg-[#22C55E]/10' : 'text-[#A7A7B0] bg-white/5'
                }`}
              >
                {item.isChecked ? 'Verified' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 🎉 SHOOT COMPLETE CARD */}
      <section className="bg-gradient-to-br from-[#181A22] to-[#1F222E] rounded-3xl border border-white/15 p-5 sm:p-6 space-y-4 shadow-2xl relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#22C55E] to-emerald-400 flex items-center justify-center text-black font-extrabold shadow-lg shadow-[#22C55E]/30">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              {allFinalChecked ? '🎉 SHOOT COMPLETE & WRAPPED' : 'SHOOT EXPORT READY'}
            </h3>
            <p className="text-xs text-[#A7A7B0]">
              Export summary for video editor, reel captions & client records
            </p>
          </div>
        </div>

        {/* Action Export Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Copy plain text */}
          <button
            id="btn-copy-summary"
            onClick={handleCopySummary}
            className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#FF3B30]/30 tap-active"
          >
            {copySuccess ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copySuccess ? 'COPIED TO CLIPBOARD! ✅' : 'COPY SUMMARY TEXT 📋'}</span>
          </button>

          {/* WhatsApp share */}
          <button
            id="btn-whatsapp-share"
            onClick={handleWhatsAppShare}
            className="py-3.5 px-4 rounded-xl bg-[#22C55E] hover:bg-[#1EA950] text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#22C55E]/20 tap-active"
          >
            <Share2 className="w-4 h-4" />
            <span>SHARE ON WHATSAPP 📲</span>
          </button>

          {/* Download JSON backup */}
          <button
            id="btn-download-json"
            onClick={() => downloadProjectJson(project)}
            className="py-3.5 px-4 rounded-xl bg-[#222530] hover:bg-[#2C303E] text-white border border-white/10 font-bold text-xs flex items-center justify-center gap-2 tap-active"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>DOWNLOAD PROJECT JSON 💾</span>
          </button>

          {/* View Shoot Overview */}
          <button
            onClick={() => onNavigate('shoot-overview')}
            className="py-3.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold text-xs flex items-center justify-center gap-2 tap-active"
          >
            <span>VIEW PROJECT OVERVIEW</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Text Preview Accordion */}
        <div className="pt-2">
          <button
            onClick={() => setShowExportSummary(!showExportSummary)}
            className="text-xs text-[#A7A7B0] hover:text-white font-semibold underline block"
          >
            {showExportSummary ? 'Hide Export Preview' : 'Show Formatted Text Summary Preview'}
          </button>

          {showExportSummary && (
            <pre className="mt-3 p-4 rounded-2xl bg-[#0B0B0F] border border-white/10 text-[11px] font-mono text-white/90 overflow-x-auto whitespace-pre-wrap max-h-72">
              {summaryText}
            </pre>
          )}
        </div>
      </section>
    </div>
  );
};
