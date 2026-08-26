import React, { useState } from 'react';
import { Play, Eye, MapPin, Calendar, Clock, Sparkles, CheckCircle2, Trash2 } from 'lucide-react';
import { ShootProject } from '../types';
import { calculateProjectProgress, formatLastUpdated, getNextIncompleteVideoIndex } from '../utils/storage';
import { ProgressBar } from './ProgressBar';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

interface ShootCardProps {
  project: ShootProject;
  onStartShoot: (project: ShootProject) => void;
  onViewDetails: (project: ShootProject) => void;
  onDeleteProject?: (projectId: string) => void;
  isToday?: boolean;
}

export const ShootCard: React.FC<ShootCardProps> = ({
  project,
  onStartShoot,
  onViewDetails,
  onDeleteProject,
  isToday = true,
}) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const progress = calculateProjectProgress(project);
  const nextVideoIndex = getNextIncompleteVideoIndex(project);
  const nextShotNumber = nextVideoIndex + 1;
  const isCompleted = progress.overallPercent === 100 || project.status === 'COMPLETED';
  const isInProgress = progress.overallPercent > 0 && !isCompleted;

  const getStatusBadge = () => {
    if (isCompleted) {
      return (
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30 flex items-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
          🟢 COMPLETED
        </span>
      );
    }
    if (isInProgress) {
      return (
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider bg-[#FF7A00]/15 text-[#FF7A00] border border-[#FF7A00]/30 flex items-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#FF7A00] animate-pulse" />
          🟠 IN PROGRESS
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider bg-white/10 text-[#A7A7B0] border border-white/10 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#A7A7B0]" />
        🔴 NOT STARTED
      </span>
    );
  };

  return (
    <>
      <div className="w-full bg-[#181A22] rounded-2xl border border-white/10 p-5 shadow-xl relative overflow-hidden group hover:border-[#FF3B30]/40 transition-all duration-300">
        {/* Background subtle glow effect */}
        <div className="absolute -right-16 -top-16 w-40 h-40 bg-gradient-to-br from-[#FF3B30]/15 to-[#FF7A00]/5 rounded-full blur-2xl pointer-events-none" />

        {/* Top row with Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            {isToday && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white">
                Today's Shoot
              </span>
            )}
            <span className="text-xs font-semibold text-[#A7A7B0] bg-white/5 px-2.5 py-0.5 rounded-md border border-white/5">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {getStatusBadge()}
            {onDeleteProject && (
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(true)}
                className="p-1.5 text-[#A7A7B0] hover:text-[#FF3B30] hover:bg-white/5 rounded-lg transition"
                title="Delete shoot"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Main Title & Location */}
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-1.5 font-['Plus_Jakarta_Sans'] group-hover:text-white transition">
            {project.businessName}
          </h2>
          <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-[#A7A7B0]">
            <span className="flex items-center gap-1 text-[#FF7A00]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{project.location || 'Location not set'}</span>
            </span>
            {project.shootTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{project.shootTime}</span>
              </span>
            )}
            {project.shootDate && (
              <span className="flex items-center gap-1 hidden sm:flex">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>{project.shootDate}</span>
              </span>
            )}
          </div>
        </div>

        {/* Mini Progress Bars Preview */}
        <div className="space-y-2.5 bg-[#12131A] p-3.5 rounded-xl border border-white/5 mb-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#A7A7B0] font-semibold">
              {isCompleted ? 'All Deliverables Completed' : 'Shoot Completion'}
            </span>
            <span className={`font-mono font-bold text-sm ${isCompleted ? 'text-[#22C55E]' : 'text-white'}`}>
              {progress.overallPercent}%
            </span>
          </div>

          <ProgressBar
            current={progress.overallPercent}
            total={100}
            size="md"
            variant={isCompleted ? 'success' : 'primary'}
            animate={true}
          />

          <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-[#A7A7B0] font-mono">
            <div className="text-center bg-[#181A22] py-1 px-1.5 rounded-md border border-white/5">
              <span className="block text-[9px] uppercase tracking-wider text-[#A7A7B0]">Info</span>
              <span className={`font-semibold ${progress.infoDone === progress.infoTotal && progress.infoTotal > 0 ? 'text-[#22C55E]' : 'text-white'}`}>
                {progress.infoDone}/{progress.infoTotal}
              </span>
            </div>
            <div className="text-center bg-[#181A22] py-1 px-1.5 rounded-md border border-white/5">
              <span className="block text-[9px] uppercase tracking-wider text-[#A7A7B0]">Photos</span>
              <span className={`font-semibold ${progress.photoDone === progress.photoTotal && progress.photoTotal > 0 ? 'text-[#22C55E]' : 'text-white'}`}>
                {progress.photoDone}/{progress.photoTotal}
              </span>
            </div>
            <div className="text-center bg-[#181A22] py-1 px-1.5 rounded-md border border-white/5">
              <span className="block text-[9px] uppercase tracking-wider text-[#A7A7B0]">Videos</span>
              <span className={`font-semibold ${progress.videoDone === progress.videoTotal && progress.videoTotal > 0 ? 'text-[#22C55E]' : 'text-white'}`}>
                {progress.videoDone}/{progress.videoTotal}
              </span>
            </div>
          </div>

          <div className="text-[10px] text-[#A7A7B0] flex items-center justify-between pt-0.5 px-0.5">
            <span>Last updated: {formatLastUpdated(project.updatedAt || project.createdAt)}</span>
            <span>{progress.totalCompleted}/{progress.totalItems} done</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            id={`start-shoot-btn-${project.id}`}
            onClick={() => onStartShoot(project)}
            className={`w-full py-3.5 px-4 rounded-xl text-white font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg transition tap-active ${
              isCompleted
                ? 'bg-gradient-to-r from-emerald-600 to-[#22C55E] shadow-emerald-900/30'
                : isInProgress
                ? 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] shadow-[#FF3B30]/30 hover:opacity-95'
                : 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] shadow-[#FF3B30]/30 hover:opacity-95'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                <span>REVIEW SHOTS</span>
              </>
            ) : isInProgress ? (
              <>
                <Play className="w-4 h-4 fill-white shrink-0" />
                <span>CONTINUE (Shot {nextShotNumber})</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white shrink-0" />
                <span>START SHOOT</span>
              </>
            )}
          </button>

          <button
            id={`view-details-btn-${project.id}`}
            onClick={() => onViewDetails(project)}
            className="w-full py-3.5 px-4 rounded-xl bg-[#222530] hover:bg-[#2A2E3D] text-white font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 border border-white/10 tap-active"
          >
            <Eye className="w-4 h-4 text-[#A7A7B0] shrink-0" />
            <span>{isCompleted ? 'VIEW SUMMARY' : 'VIEW DETAILS'}</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {onDeleteProject && (
        <DeleteConfirmationModal
          isOpen={isDeleteModalOpen}
          projectName={project.businessName}
          onCancel={() => setIsDeleteModalOpen(false)}
          onConfirm={() => {
            setIsDeleteModalOpen(false);
            onDeleteProject(project.id);
          }}
        />
      )}
    </>
  );
};
