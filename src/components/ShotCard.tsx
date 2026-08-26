import React, { useState } from 'react';
import {
  Check,
  RotateCcw,
  Clock,
  Trash2,
  Edit3,
  Camera,
  Film,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PhotoShotItem, VideoShotItem, MediaTake } from '../types';
import { MediaUploader } from './MediaUploader';

interface ShotCardProps {
  type: 'photo' | 'video';
  shot: PhotoShotItem | VideoShotItem;
  index: number;
  onToggleDone: (id: string) => void;
  onAddTake: (id: string, take: MediaTake) => void;
  onDeleteTake: (id: string, takeId: string) => void;
  onRetake: (id: string) => void;
  onUpdateNotes?: (id: string, notes: string) => void;
  onDeleteCustom?: (id: string) => void;
  onViewTake?: (take: MediaTake) => void;
}

export const ShotCard: React.FC<ShotCardProps> = ({
  type,
  shot,
  index,
  onToggleDone,
  onAddTake,
  onDeleteTake,
  onRetake,
  onUpdateNotes,
  onDeleteCustom,
  onViewTake,
}) => {
  const isVideo = type === 'video';
  const videoShot = isVideo ? (shot as VideoShotItem) : null;
  const photoShot = !isVideo ? (shot as PhotoShotItem) : null;

  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [noteText, setNoteText] = useState(shot.notes || '');

  const hasTakes = shot.takes && shot.takes.length > 0;
  const isDone = shot.isDone || hasTakes;

  const handleSaveNotes = () => {
    onUpdateNotes?.(shot.id, noteText);
    setIsEditingNotes(false);
  };

  return (
    <div
      className={`w-full rounded-2xl border transition-all duration-200 overflow-hidden ${
        isDone
          ? 'bg-[#181A22] border-[#22C55E]/40 shadow-sm'
          : 'bg-[#14151C] border-white/10 hover:border-white/20'
      }`}
    >
      {/* Top Header info */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          {/* Index & Name */}
          <div className="flex items-start gap-3 min-w-0">
            <span
              className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                isDone
                  ? 'bg-[#22C55E] text-black font-extrabold'
                  : 'bg-white/10 text-[#A7A7B0]'
              }`}
            >
              {isDone ? '✓' : index + 1}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <h3 className="text-base font-bold text-white tracking-tight font-['Plus_Jakarta_Sans']">
                  {shot.name}
                </h3>
                {videoShot?.categoryTag && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/5 text-[#A7A7B0] border border-white/5">
                    {videoShot.categoryTag}
                  </span>
                )}
                {shot.required && (
                  <span className="text-[10px] font-bold text-[#FF3B30] bg-[#FF3B30]/10 px-1.5 py-0.5 rounded">
                    Must Have
                  </span>
                )}
              </div>

              {/* Purpose / Description */}
              <p className="text-xs text-[#A7A7B0] leading-relaxed">
                {isVideo ? videoShot?.purpose : photoShot?.description}
              </p>
            </div>
          </div>

          {/* Duration Badge for Videos */}
          {isVideo && videoShot?.recommendedDuration && (
            <div className="shrink-0 flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-[#0B0B0F] border border-white/10 text-[#FF7A00]">
              <Clock className="w-3.5 h-3.5" />
              <span>{videoShot.recommendedDuration}</span>
            </div>
          )}
        </div>

        {/* Media Uploader & Takes Preview */}
        <div className="pt-1">
          <MediaUploader
            type={type}
            takes={shot.takes}
            onAddTake={(take) => onAddTake(shot.id, take)}
            onDeleteTake={(takeId) => onDeleteTake(shot.id, takeId)}
            onViewTake={onViewTake}
          />
        </div>

        {/* Existing Note if any */}
        {shot.notes && !isEditingNotes && (
          <div className="text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl flex items-center justify-between">
            <span>📝 {shot.notes}</span>
            <button
              onClick={() => setIsEditingNotes(true)}
              className="text-[11px] underline text-[#A7A7B0] hover:text-white ml-2"
            >
              Edit
            </button>
          </div>
        )}

        {/* Note Editor */}
        {isEditingNotes && (
          <div className="space-y-2 pt-1">
            <input
              type="text"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="e.g. Needs better lighting, retook with warm lamp"
              className="w-full px-3 py-2 rounded-xl bg-[#0B0B0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#FF7A00]"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsEditingNotes(false)}
                className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-[#A7A7B0]"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNotes}
                className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-xs font-bold text-white"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* Action Controls Toolbar */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            {!isEditingNotes && (
              <button
                onClick={() => setIsEditingNotes(true)}
                className="text-[11px] text-[#A7A7B0] hover:text-white font-medium flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" />
                <span>{shot.notes ? 'Edit Note' : '+ Note'}</span>
              </button>
            )}

            {shot.isCustom && onDeleteCustom && (
              <button
                onClick={() => onDeleteCustom(shot.id)}
                className="text-[11px] text-rose-400 hover:text-rose-300 font-medium flex items-center gap-1 ml-2"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {hasTakes && (
              <button
                onClick={() => onRetake(shot.id)}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-[#A7A7B0] hover:text-white flex items-center gap-1.5 transition border border-white/5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RETAKE</span>
              </button>
            )}

            <button
              id={`toggle-done-${shot.id}`}
              onClick={() => onToggleDone(shot.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 tap-active transition ${
                isDone
                  ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40'
                  : 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white shadow-md shadow-[#FF3B30]/20'
              }`}
            >
              <Check className={`w-4 h-4 ${isDone ? 'stroke-[3]' : ''}`} />
              <span>{isDone ? 'DONE ✓' : 'MARK DONE'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
