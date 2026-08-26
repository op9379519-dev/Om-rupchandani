import React, { useRef } from 'react';
import { Camera, Video as VideoIcon, Plus, Image as ImageIcon } from 'lucide-react';
import { MediaTake } from '../types';

interface MediaUploaderProps {
  type: 'photo' | 'video';
  takes: MediaTake[];
  onAddTake: (take: MediaTake) => void;
  onDeleteTake: (takeId: string) => void;
  onViewTake?: (take: MediaTake) => void;
  compact?: boolean;
}

export const MediaUploader: React.FC<MediaUploaderProps> = ({
  type,
  takes,
  onAddTake,
  onDeleteTake,
  onViewTake,
  compact = false,
}) => {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (!dataUrl) return;

      const newTake: MediaTake = {
        id: `take_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        dataUrl,
        type,
        timestamp: Date.now(),
        fileName: file.name,
      };

      onAddTake(newTake);
    };
    reader.readAsDataURL(file);

    // Reset input value so same file can be selected again if needed
    e.target.value = '';
  };

  return (
    <div className="w-full space-y-2">
      {/* Hidden file inputs for Camera Capture and Gallery Browse */}
      <input
        ref={cameraInputRef}
        type="file"
        accept={type === 'photo' ? 'image/*' : 'video/*'}
        capture="environment"
        onChange={handleFileSelected}
        className="hidden"
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept={type === 'photo' ? 'image/*' : 'video/*'}
        onChange={handleFileSelected}
        className="hidden"
      />

      {/* Captured Takes Thumbnails Strip */}
      {takes.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-1">
          {takes.map((take, idx) => (
            <div
              key={take.id}
              onClick={() => onViewTake?.(take)}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#0B0B0F] border border-white/20 overflow-hidden shrink-0 cursor-pointer group shadow-md"
            >
              {take.type === 'photo' ? (
                <img
                  src={take.dataUrl}
                  alt={`Take ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <video
                  src={take.dataUrl}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
              )}

              {/* Take Tag Badge */}
              <span className="absolute bottom-1 left-1 px-1 py-0.2 text-[9px] font-bold bg-black/80 text-white rounded">
                #{idx + 1}
              </span>

              {/* Delete Mini Cross */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteTake(take.id);
                }}
                className="absolute top-1 right-1 w-4 h-4 rounded-full bg-black/80 text-rose-400 hover:text-white flex items-center justify-center text-[10px] font-bold border border-white/20"
                aria-label="Delete take"
              >
                ✕
              </button>
            </div>
          ))}

          {/* Quick Add Another Take Button */}
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-dashed border-white/20 hover:border-[#FF3B30] bg-white/5 hover:bg-white/10 flex flex-col items-center justify-center text-[#A7A7B0] hover:text-white shrink-0 transition"
            title="Add another take"
          >
            <Plus className="w-4 h-4" />
            <span className="text-[9px] font-semibold">Take +</span>
          </button>
        </div>
      )}

      {/* Main Action Buttons Trigger */}
      {takes.length === 0 && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className={`flex-1 py-2.5 px-3 rounded-xl bg-[#222530] hover:bg-[#2C303E] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-2 tap-active transition ${
              type === 'video' ? 'hover:border-[#FF3B30]' : 'hover:border-cyan-400'
            }`}
          >
            {type === 'photo' ? (
              <>
                <Camera className="w-4 h-4 text-cyan-400" />
                <span>Open Camera</span>
              </>
            ) : (
              <>
                <VideoIcon className="w-4 h-4 text-[#FF3B30]" />
                <span>Record Clip</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => galleryInputRef.current?.click()}
            className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#A7A7B0] hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            title="Upload from Gallery / Files"
          >
            <ImageIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Gallery</span>
          </button>
        </div>
      )}
    </div>
  );
};
