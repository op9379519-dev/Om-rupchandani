import React from 'react';
import { X, Trash2, Calendar, FileText } from 'lucide-react';
import { MediaTake } from '../types';

interface MediaGalleryModalProps {
  take: MediaTake | null;
  onClose: () => void;
  onDelete: (takeId: string) => void;
}

export const MediaGalleryModal: React.FC<MediaGalleryModalProps> = ({
  take,
  onClose,
  onDelete,
}) => {
  if (!take) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#181A22] border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Top bar */}
        <div className="p-4 flex items-center justify-between border-b border-white/10 bg-[#12131A]">
          <div className="flex items-center gap-2 text-xs text-[#A7A7B0]">
            <Calendar className="w-3.5 h-3.5 text-[#FF7A00]" />
            <span>{new Date(take.timestamp).toLocaleTimeString()}</span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono uppercase text-[10px]">
              {take.type}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#A7A7B0] hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media Preview Container */}
        <div className="flex-1 bg-black flex items-center justify-center p-2 min-h-[300px] max-h-[55vh] overflow-hidden">
          {take.type === 'photo' ? (
            <img
              src={take.dataUrl}
              alt="Media take preview"
              className="max-h-full max-w-full object-contain rounded-xl"
              referrerPolicy="no-referrer"
            />
          ) : (
            <video
              src={take.dataUrl}
              controls
              autoPlay
              className="max-h-full max-w-full object-contain rounded-xl"
            />
          )}
        </div>

        {/* Bottom controls */}
        <div className="p-4 bg-[#12131A] border-t border-white/10 flex items-center justify-between">
          <div className="text-xs text-[#A7A7B0] truncate max-w-[200px]">
            {take.fileName || 'Camera Take'}
          </div>

          <button
            onClick={() => {
              onDelete(take.id);
              onClose();
            }}
            className="px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 font-bold text-xs flex items-center gap-1.5 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Take</span>
          </button>
        </div>
      </div>
    </div>
  );
};
