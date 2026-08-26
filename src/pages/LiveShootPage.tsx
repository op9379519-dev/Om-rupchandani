import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  RotateCcw,
  Clock,
  Camera,
  Film,
  Sparkles,
  Layers,
  CheckCircle2,
  Video as VideoIcon,
  Play,
  Square,
} from 'lucide-react';
import { ShootProject, VideoShotItem, MediaTake, ActivePage } from '../types';
import { MediaUploader } from '../components/MediaUploader';
import { MediaGalleryModal } from '../components/MediaGalleryModal';

interface LiveShootPageProps {
  project: ShootProject;
  onNavigate: (page: ActivePage) => void;
  onToggleDone: (shotId: string) => void;
  onAddTake: (shotId: string, take: MediaTake) => void;
  onDeleteTake: (shotId: string, takeId: string) => void;
  onRetake: (shotId: string) => void;
  onSaveActiveShotIndex: (index: number) => void;
}

export const LiveShootPage: React.FC<LiveShootPageProps> = ({
  project,
  onNavigate,
  onToggleDone,
  onAddTake,
  onDeleteTake,
  onRetake,
  onSaveActiveShotIndex,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(project.activeShotIndex || 0);
  const [showShotDrawer, setShowShotDrawer] = useState(false);
  const [selectedTake, setSelectedTake] = useState<MediaTake | null>(null);

  // Live Timer Metronome / Stopwatch helper for shooting duration
  const [isRecordingTimer, setIsRecordingTimer] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const timerRef = useRef<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const videos = project.videos;
  const currentShot: VideoShotItem | undefined = videos[currentIndex] || videos[0];

  // Timer logic for 5-8s director pacing
  useEffect(() => {
    if (isRecordingTimer) {
      timerRef.current = window.setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setTimerSeconds(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecordingTimer]);

  if (!currentShot) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-white">No video shots in this shoot.</p>
        <button
          onClick={() => onNavigate('shoot-overview')}
          className="px-4 py-2 bg-[#FF3B30] text-white rounded-xl font-bold"
        >
          Back to Overview
        </button>
      </div>
    );
  }

  const isCurrentDone = currentShot.isDone || currentShot.takes.length > 0;
  const completedCount = videos.filter((v) => v.isDone || v.takes.length > 0).length;

  const goToIndex = (newIdx: number) => {
    setCurrentIndex(newIdx);
    onSaveActiveShotIndex(newIdx);
  };

  const handleNext = () => {
    if (currentIndex < videos.length - 1) {
      goToIndex(currentIndex + 1);
    } else {
      onNavigate('final-check');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      goToIndex(currentIndex - 1);
    }
  };

  const handleToggleCurrentDone = () => {
    onToggleDone(currentShot.id);
    if (!isCurrentDone && currentIndex < videos.length - 1) {
      // Auto advance to next shot
      setTimeout(() => {
        goToIndex(currentIndex + 1);
      }, 300);
    }
  };

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (!dataUrl) return;

      const newTake: MediaTake = {
        id: `take_live_${Date.now()}`,
        dataUrl,
        type: file.type.startsWith('video') ? 'video' : 'photo',
        timestamp: Date.now(),
        fileName: file.name,
      };

      onAddTake(currentShot.id, newTake);
      // If was not done, auto mark done
      if (!currentShot.isDone) {
        onToggleDone(currentShot.id);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-between space-y-4 pb-24 max-w-lg mx-auto">
      {/* Hidden file capture */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*,image/*"
        capture="environment"
        onChange={handleCameraCapture}
        className="hidden"
      />

      {/* Top Header: Business name, close button & shot drawer trigger */}
      <div className="flex items-center justify-between gap-2 p-3 bg-[#181A22] rounded-2xl border border-white/10">
        <button
          onClick={() => onNavigate('shoot-overview')}
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#A7A7B0] hover:text-white transition"
          title="Exit Live Mode"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center min-w-0 flex-1 px-2">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF7A00] block truncate">
            {project.businessName}
          </span>
          <span className="text-xs font-bold text-white tracking-tight">
            SHOT {currentIndex + 1} OF {videos.length}
          </span>
        </div>

        <button
          onClick={() => setShowShotDrawer(true)}
          className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white flex items-center gap-1.5 border border-white/10"
          title="View All Shots"
        >
          <Layers className="w-4 h-4 text-[#FF3B30]" />
          <span>Shots</span>
        </button>
      </div>

      {/* Hero Shot Screen / Director Prompter Box */}
      <div className="flex-1 bg-[#14151C] rounded-3xl border border-white/15 p-6 shadow-2xl flex flex-col justify-between space-y-4 relative overflow-hidden">
        {/* Subtle background stage lighting */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#FF3B30]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Top Info within card */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider bg-white/10 text-white font-mono">
              {currentShot.categoryTag || 'Shot'} #{currentIndex + 1}
            </span>

            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#FF7A00] bg-[#FF7A00]/10 px-2.5 py-1 rounded-lg">
              <Clock className="w-3.5 h-3.5" />
              <span>Record {currentShot.recommendedDuration}</span>
            </div>
          </div>

          {/* Large Clean Shot Title */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight font-['Plus_Jakarta_Sans']">
            {currentShot.name}
          </h2>

          {/* Director Purpose & Framing Tip */}
          <div className="p-3.5 rounded-2xl bg-[#0B0B0F]/80 border border-white/10 space-y-1">
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#A7A7B0] block">
              Director Instructions:
            </span>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-medium">
              {currentShot.purpose}
            </p>
          </div>
        </div>

        {/* Takes Strip if available */}
        {currentShot.takes.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-[#A7A7B0] uppercase tracking-wider">
              Recorded Takes ({currentShot.takes.length}):
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {currentShot.takes.map((take, idx) => (
                <div
                  key={take.id}
                  onClick={() => setSelectedTake(take)}
                  className="relative w-16 h-16 rounded-xl bg-black border border-white/20 overflow-hidden shrink-0 cursor-pointer shadow-md group"
                >
                  {take.type === 'photo' ? (
                    <img src={take.dataUrl} alt={`Take ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <video src={take.dataUrl} className="w-full h-full object-cover" />
                  )}
                  <span className="absolute bottom-1 left-1 px-1 text-[9px] font-bold bg-black/80 text-white rounded">
                    #{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Timing / Stopwatch Metronome */}
        <div className="p-3 rounded-2xl bg-[#0B0B0F] border border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={`w-3 h-3 rounded-full ${
                isRecordingTimer ? 'bg-[#FF3B30] animate-ping' : 'bg-white/20'
              }`}
            />
            <span className="text-xs font-mono font-bold text-white">
              {isRecordingTimer ? `Shooting: ${timerSeconds}s` : 'Target: 5–8s'}
            </span>
          </div>

          <button
            onClick={() => setIsRecordingTimer(!isRecordingTimer)}
            className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              isRecordingTimer
                ? 'bg-[#FF3B30] text-white shadow-md'
                : 'bg-white/10 text-[#A7A7B0] hover:text-white'
            }`}
          >
            {isRecordingTimer ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
            <span>{isRecordingTimer ? 'Stop Timer' : 'Pacing Timer'}</span>
          </button>
        </div>

        {/* Huge One-Handed Record / Capture Trigger Button */}
        <div className="space-y-3 pt-2">
          <button
            id="btn-live-record-trigger"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] hover:opacity-95 text-white font-extrabold text-lg tracking-wider flex items-center justify-center gap-3 shadow-2xl shadow-[#FF3B30]/40 tap-active glow-accent"
          >
            <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF3B30]" />
            </div>
            <span>🔴 RECORD TAKE / CAMERA</span>
          </button>

          {/* Secondary Quick Actions: Done / Retake */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              id="btn-live-mark-done"
              onClick={handleToggleCurrentDone}
              className={`py-3.5 rounded-xl font-extrabold text-xs tracking-wider flex items-center justify-center gap-2 tap-active transition ${
                isCurrentDone
                  ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40'
                  : 'bg-[#222530] text-white border border-white/10 hover:border-[#22C55E]'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isCurrentDone ? 'DONE ✓' : 'MARK DONE'}</span>
            </button>

            <button
              id="btn-live-retake"
              onClick={() => onRetake(currentShot.id)}
              className="py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#A7A7B0] hover:text-white font-extrabold text-xs tracking-wider flex items-center justify-center gap-2 tap-active transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RETAKE 🔄</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation & Progress Track */}
      <div className="space-y-2.5 px-1">
        {/* Navigation Step Arrows */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex-1 py-3 px-4 rounded-xl bg-[#181A22] disabled:opacity-30 border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-1.5 tap-active"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>PREVIOUS</span>
          </button>

          <button
            onClick={handleNext}
            className="flex-1 py-3 px-4 rounded-xl bg-[#181A22] hover:bg-[#222530] border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-1.5 tap-active"
          >
            <span>{currentIndex === videos.length - 1 ? 'FINAL CHECK' : 'NEXT SHOT'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Progress Track (e.g. ██████░░░░ 7/18) */}
        <div className="p-3 bg-[#181A22] rounded-xl border border-white/10 flex items-center justify-between text-xs">
          <span className="font-mono text-white/90 tracking-widest text-[11px] truncate">
            {videos
              .map((v, idx) => (v.isDone || v.takes.length > 0 ? '█' : idx === currentIndex ? '▶' : '░'))
              .join('')}
          </span>
          <span className="font-mono font-bold text-[#FF7A00] ml-2 shrink-0">
            {completedCount}/{videos.length} Done
          </span>
        </div>
      </div>

      {/* Quick Jump Shot Drawer Modal */}
      {showShotDrawer && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-lg bg-[#181A22] border-t sm:border border-white/20 rounded-t-3xl sm:rounded-3xl p-5 space-y-4 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">All Video Shots ({videos.length})</h3>
              <button
                onClick={() => setShowShotDrawer(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {videos.map((shot, idx) => {
                const isDone = shot.isDone || shot.takes.length > 0;
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={shot.id}
                    onClick={() => {
                      goToIndex(idx);
                      setShowShotDrawer(false);
                    }}
                    className={`w-full p-3 rounded-xl text-left border flex items-center justify-between gap-2 transition ${
                      isCurrent
                        ? 'bg-[#FF3B30]/15 border-[#FF3B30] text-white'
                        : isDone
                        ? 'bg-[#12131A] border-[#22C55E]/30 text-white/90'
                        : 'bg-[#101117] border-white/5 text-white/70 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-md text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                          isDone ? 'bg-[#22C55E] text-black' : 'bg-white/10 text-white'
                        }`}
                      >
                        {isDone ? '✓' : idx + 1}
                      </span>
                      <span className="text-xs font-bold truncate">{shot.name}</span>
                    </div>

                    <span className="text-[10px] font-mono text-[#A7A7B0] shrink-0">
                      {shot.recommendedDuration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      <MediaGalleryModal
        take={selectedTake}
        onClose={() => setSelectedTake(null)}
        onDelete={(takeId) => {
          onDeleteTake(currentShot.id, takeId);
          setSelectedTake(null);
        }}
      />
    </div>
  );
};
