import React, { useState } from 'react';
import { Plus, Camera, CheckCheck, Sparkles, Image as ImageIcon } from 'lucide-react';
import { PhotoShotItem, MediaTake } from '../types';
import { ShotCard } from '../components/ShotCard';
import { ProgressBar } from '../components/ProgressBar';
import { MediaGalleryModal } from '../components/MediaGalleryModal';

interface PhotoChecklistPageProps {
  photos: PhotoShotItem[];
  businessName: string;
  category: string;
  onToggleDone: (id: string) => void;
  onAddTake: (id: string, take: MediaTake) => void;
  onDeleteTake: (id: string, takeId: string) => void;
  onRetake: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onAddCustomPhoto: (name: string, description: string) => void;
  onDeleteCustomPhoto: (id: string) => void;
}

export const PhotoChecklistPage: React.FC<PhotoChecklistPageProps> = ({
  photos,
  businessName,
  category,
  onToggleDone,
  onAddTake,
  onDeleteTake,
  onRetake,
  onUpdateNotes,
  onAddCustomPhoto,
  onDeleteCustomPhoto,
}) => {
  const [selectedTake, setSelectedTake] = useState<MediaTake | null>(null);
  const [selectedShotIdForTake, setSelectedShotIdForTake] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');

  const completedCount = photos.filter((p) => p.isDone || p.takes.length > 0).length;
  const totalCount = photos.length;

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    onAddCustomPhoto(customName.trim(), customDesc.trim());
    setCustomName('');
    setCustomDesc('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5 pb-28">
      {/* Header Summary */}
      <div className="bg-[#181A22] rounded-3xl border border-white/10 p-5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
              PHOTO CHECKLIST
            </h1>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              Still shots & menu captures for thumbnail & post carousel
            </p>
          </div>
          <span className="font-mono text-sm font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-xl border border-cyan-500/20">
            {completedCount}/{totalCount}
          </span>
        </div>

        <ProgressBar
          current={completedCount}
          total={totalCount}
          variant="photo"
          size="md"
          showNumbers={false}
          showPercentage={true}
        />

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-[#A7A7B0] font-medium">
            Category: <strong className="text-white">{category}</strong>
          </span>

          <button
            id="btn-add-custom-photo"
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 rounded-xl bg-[#222530] hover:bg-[#2C303E] text-cyan-400 border border-cyan-400/30 text-xs font-bold flex items-center gap-1.5 tap-active"
          >
            <Plus className="w-4 h-4" />
            <span>ADD CUSTOM PHOTO</span>
          </button>
        </div>
      </div>

      {/* Photo Cards List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {photos.map((shot, idx) => (
          <ShotCard
            key={shot.id}
            type="photo"
            shot={shot}
            index={idx}
            onToggleDone={onToggleDone}
            onAddTake={onAddTake}
            onDeleteTake={onDeleteTake}
            onRetake={onRetake}
            onUpdateNotes={onUpdateNotes}
            onDeleteCustom={onDeleteCustomPhoto}
            onViewTake={(take) => {
              setSelectedTake(take);
              setSelectedShotIdForTake(shot.id);
            }}
          />
        ))}
      </div>

      {/* Full Take View Lightbox Modal */}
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

      {/* Add Custom Photo Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-[#181A22] border border-white/20 rounded-3xl p-5 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Add Custom Photo Shot</h3>
            <form onSubmit={handleAddCustom} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                  Photo Shot Title:
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Vintage Neon Wall art, Chef holding trophy..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                  Description / Framing Guide:
                </label>
                <input
                  type="text"
                  value={customDesc}
                  onChange={(e) => setCustomDesc(e.target.value)}
                  placeholder="e.g. Portrait mode with blurry background lights"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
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
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xs shadow-md"
                >
                  Add Photo Shot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
