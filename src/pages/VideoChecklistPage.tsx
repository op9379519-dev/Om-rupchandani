import React, { useState } from 'react';
import {
  Film,
  Plus,
  Play,
  Sparkles,
  ShieldAlert,
  Clock,
  CheckCircle2,
  Video as VideoIcon,
  Filter,
} from 'lucide-react';
import { VideoShotItem, MediaTake, ActivePage } from '../types';
import { ShotCard } from '../components/ShotCard';
import { ProgressBar } from '../components/ProgressBar';
import { MediaGalleryModal } from '../components/MediaGalleryModal';

interface VideoChecklistPageProps {
  videos: VideoShotItem[];
  businessName: string;
  category: string;
  onToggleDone: (id: string) => void;
  onAddTake: (id: string, take: MediaTake) => void;
  onDeleteTake: (id: string, takeId: string) => void;
  onRetake: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onAddCustomVideo: (name: string, purpose: string, duration: string) => void;
  onDeleteCustomVideo: (id: string) => void;
  onStartLiveMode: () => void;
  onOpenRules: () => void;
}

export const VideoChecklistPage: React.FC<VideoChecklistPageProps> = ({
  videos,
  businessName,
  category,
  onToggleDone,
  onAddTake,
  onDeleteTake,
  onRetake,
  onUpdateNotes,
  onAddCustomVideo,
  onDeleteCustomVideo,
  onStartLiveMode,
  onOpenRules,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [selectedTake, setSelectedTake] = useState<MediaTake | null>(null);
  const [selectedShotIdForTake, setSelectedShotIdForTake] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customPurpose, setCustomPurpose] = useState('');
  const [customDuration, setCustomDuration] = useState('5–8s');

  const completedCount = videos.filter((v) => v.isDone || v.takes.length > 0).length;
  const totalCount = videos.length;

  // Extract unique category tags
  const tags = ['ALL', ...Array.from(new Set(videos.map((v) => v.categoryTag || 'General')))];

  const filteredVideos =
    selectedTag === 'ALL'
      ? videos
      : videos.filter((v) => (v.categoryTag || 'General') === selectedTag);

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    onAddCustomVideo(customName.trim(), customPurpose.trim(), customDuration);
    setCustomName('');
    setCustomPurpose('');
    setCustomDuration('5–8s');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5 pb-28">
      {/* Top Sticky/Hero Card with Live Shoot Trigger */}
      <div className="bg-[#181A22] rounded-3xl border border-white/10 p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
              VIDEO SHOT LIST
            </h1>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              High-retention reel clips • Recommended duration: 5–8s
            </p>
          </div>
          <span className="font-mono text-sm font-bold text-[#FF3B30] bg-[#FF3B30]/10 px-3 py-1.5 rounded-xl border border-[#FF3B30]/20">
            {completedCount}/{totalCount}
          </span>
        </div>

        <ProgressBar
          current={completedCount}
          total={totalCount}
          variant="video"
          size="md"
          showNumbers={false}
          showPercentage={true}
        />

        {/* Live Mode & Add Custom Shot CTA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            id="btn-go-live-shoot"
            onClick={onStartLiveMode}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-extrabold text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#FF3B30]/30 tap-active"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>ENTER LIVE SHOOT MODE 🎥</span>
          </button>

          <button
            id="btn-add-custom-video"
            onClick={() => setShowAddModal(true)}
            className="w-full py-3 px-4 rounded-xl bg-[#222530] hover:bg-[#2C303E] text-white border border-white/10 font-bold text-xs flex items-center justify-center gap-2 transition tap-active"
          >
            <Plus className="w-4 h-4 text-[#FF7A00]" />
            <span>ADD CUSTOM VIDEO SHOT</span>
          </button>
        </div>
      </div>

      {/* 📱 RECORDING RULES BANNER CARD */}
      <div className="bg-[#12131A] rounded-2xl border border-white/10 p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5" />
            <span>📱 RECORDING RULES</span>
          </h3>
          <button
            onClick={onOpenRules}
            className="text-[11px] font-bold text-[#A7A7B0] hover:text-white underline"
          >
            View Full Guide
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-white/90">
          <span className="px-2.5 py-1 rounded-lg bg-[#181A22] border border-white/5">9:16 Vertical</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#181A22] border border-white/5">4K if available</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#181A22] border border-white/5">5–8s per clip</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#181A22] border border-white/5">Clean lens ✨</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#181A22] border border-white/5">Stable phone</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#181A22] border border-white/5">Good lighting</span>
        </div>
      </div>

      {/* ⚠️ PEOPLE & PRIVACY REMINDER CARD */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-amber-400">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>⚠️ PEOPLE & PRIVACY REMINDER</span>
        </div>
        <p className="text-[11px] leading-relaxed">
          Before recording people, ask for permission. Avoid focusing on customers' identifiable faces without permission. Staff/demonstrations should only be recorded with permission.
        </p>
      </div>

      {/* Category Filter Pills */}
      {tags.length > 2 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition tap-active ${
                selectedTag === tag
                  ? 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white shadow-md'
                  : 'bg-[#181A22] text-[#A7A7B0] hover:text-white border border-white/5'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* Video Shots List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {filteredVideos.map((shot, idx) => (
          <ShotCard
            key={shot.id}
            type="video"
            shot={shot}
            index={idx}
            onToggleDone={onToggleDone}
            onAddTake={onAddTake}
            onDeleteTake={onDeleteTake}
            onRetake={onRetake}
            onUpdateNotes={onUpdateNotes}
            onDeleteCustom={onDeleteCustomVideo}
            onViewTake={(take) => {
              setSelectedTake(take);
              setSelectedShotIdForTake(shot.id);
            }}
          />
        ))}
      </div>

      {/* Media Lightbox */}
      <MediaGalleryModal
        take={selectedTake}
        onClose={() => setSelectedTake(null)}
        onDelete={(takeId) => {
          if (selectedShotIdForTake) {
            onDeleteTake(selectedShotIdForTake, takeId);
          }
          setSelectedTake(null);
        }}
      />

      {/* Add Custom Video Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-[#181A22] border border-white/20 rounded-3xl p-5 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Add Custom Video Shot</h3>
            <form onSubmit={handleAddCustom} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                  Shot Name / Angle:
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Molten Cheese Sizzle, Cocktail Flame Toss..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                  Purpose / Director's Note:
                </label>
                <input
                  type="text"
                  value={customPurpose}
                  onChange={(e) => setCustomPurpose(e.target.value)}
                  placeholder="e.g. 1.5s hook clip showing glowing charcoal flame"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-[#FF3B30]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                  Recommended Duration:
                </label>
                <select
                  value={customDuration}
                  onChange={(e) => setCustomDuration(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
                >
                  <option value="3–5s">3–5 seconds (Fast hook)</option>
                  <option value="5–8s">5–8 seconds (Recommended standard)</option>
                  <option value="8–12s">8–12 seconds (Detailed process)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-xs font-medium text-[#A7A7B0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-xs shadow-md"
                >
                  Add Shot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
