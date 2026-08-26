import React, { useState } from 'react';
import {
  FolderGit2,
  Search,
  Plus,
  Play,
  Eye,
  Trash2,
  MapPin,
  Calendar,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import { ShootProject, ActivePage } from '../types';
import { calculateProjectProgress, formatLastUpdated, getNextIncompleteVideoIndex } from '../utils/storage';
import { ProgressBar } from '../components/ProgressBar';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal';

interface PastShootsPageProps {
  projects: ShootProject[];
  onSelectProject: (project: ShootProject) => void;
  onNavigate: (page: ActivePage) => void;
  onDeleteProject: (projectId: string) => void;
}

export const PastShootsPage: React.FC<PastShootsPageProps> = ({
  projects,
  onSelectProject,
  onNavigate,
  onDeleteProject,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');
  const [projectToDelete, setProjectToDelete] = useState<ShootProject | null>(null);

  const filteredProjects = projects.filter((proj) => {
    const matchesSearch =
      proj.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.landmark?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatusFilter === 'ALL' || proj.status === selectedStatusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-5 pb-28">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
            PAST SHOOTS & PROJECTS
          </h1>
          <p className="text-xs text-[#A7A7B0] mt-0.5">
            {projects.length} shoot project{projects.length === 1 ? '' : 's'} recorded locally on this device
          </p>
        </div>

        <button
          onClick={() => onNavigate('create-shoot')}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-xs flex items-center gap-1.5 shadow-md tap-active"
        >
          <Plus className="w-4 h-4" />
          <span>New Shoot</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="space-y-3 bg-[#181A22] p-4 rounded-2xl border border-white/10 shadow-lg">
        <div className="relative">
          <Search className="w-4 h-4 text-[#A7A7B0] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shoots by business, location, category..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-[#FF3B30]"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[11px] font-bold text-[#A7A7B0] mr-1">Status:</span>
          {[
            { key: 'ALL', label: 'All Shoots' },
            { key: 'IN PROGRESS', label: '🟠 In Progress' },
            { key: 'COMPLETED', label: '🟢 Completed' },
            { key: 'NOT STARTED', label: '🔴 Not Started' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setSelectedStatusFilter(item.key)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition ${
                selectedStatusFilter === item.key
                  ? 'bg-white text-black font-extrabold shadow-sm'
                  : 'bg-white/5 text-[#A7A7B0] hover:text-white border border-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map((project) => {
          const progress = calculateProjectProgress(project);
          const totalPhotosCaptured = project.photos.reduce((acc, p) => acc + (p.takes?.length || 0), 0);
          const totalVideosCaptured = project.videos.reduce((acc, v) => acc + (v.takes?.length || 0), 0);
          const nextIndex = getNextIncompleteVideoIndex(project);
          const isDone = project.status === 'COMPLETED';

          return (
            <div
              key={project.id}
              className="bg-[#181A22] rounded-2xl border border-white/10 p-5 shadow-lg space-y-4 hover:border-white/20 transition group"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/5 text-[#FF7A00] border border-white/5">
                      {project.category}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded flex items-center gap-1 ${
                        isDone
                          ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30'
                          : project.status === 'IN PROGRESS'
                          ? 'bg-[#FF7A00]/15 text-[#FF7A00] border border-[#FF7A00]/30'
                          : 'bg-white/5 text-[#A7A7B0] border border-white/10'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          COMPLETED
                        </>
                      ) : project.status === 'IN PROGRESS' ? (
                        '🟠 IN PROGRESS'
                      ) : (
                        '🔴 NOT STARTED'
                      )}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white tracking-tight">
                    {project.businessName}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A7A7B0] mt-1">
                    <span className="flex items-center gap-1 text-[#FF7A00]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.location || 'Location not set'}</span>
                    </span>
                    {project.shootDate && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{project.shootDate}</span>
                      </span>
                    )}
                    <span>• Last updated: {formatLastUpdated(project.updatedAt || project.createdAt)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setProjectToDelete(project)}
                  className="p-2 rounded-xl text-[#A7A7B0] hover:text-[#FF3B30] hover:bg-[#FF3B30]/10 transition"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Progress and Media Counts */}
              <div className="space-y-1.5 bg-[#12131A] p-3.5 rounded-xl border border-white/5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#A7A7B0] font-semibold">
                    {isDone ? 'All Checklist Deliverables Done' : 'Progress'}
                  </span>
                  <span className={`font-mono font-bold ${isDone ? 'text-[#22C55E]' : 'text-white'}`}>
                    {progress.overallPercent}%
                  </span>
                </div>
                <ProgressBar
                  current={progress.overallPercent}
                  total={100}
                  size="sm"
                  variant={isDone ? 'success' : 'primary'}
                />
                <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-[#A7A7B0]">
                  <span>📋 Info: {progress.infoDone}/{progress.infoTotal}</span>
                  <span>📸 Photos: {progress.photoDone}/{progress.photoTotal} ({totalPhotosCaptured} takes)</span>
                  <span>🎥 Videos: {progress.videoDone}/{progress.videoTotal} ({totalVideosCaptured} clips)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    onSelectProject(project);
                    onNavigate('shoot-overview');
                  }}
                  className="py-2.5 px-3 rounded-xl bg-[#222530] hover:bg-[#2C303E] text-white text-xs font-bold flex items-center justify-center gap-1.5 border border-white/10 tap-active"
                >
                  <Eye className="w-4 h-4 text-[#A7A7B0]" />
                  <span>{isDone ? 'View Summary' : 'View Details'}</span>
                </button>

                <button
                  onClick={() => {
                    onSelectProject(project);
                    onNavigate('live-shoot');
                  }}
                  className={`py-2.5 px-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md tap-active ${
                    isDone
                      ? 'bg-gradient-to-r from-emerald-600 to-[#22C55E]'
                      : 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00]'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isDone ? 'Review Shots' : `Continue (Shot ${nextIndex + 1})`}</span>
                </button>
              </div>
            </div>
          );
        })}

        {filteredProjects.length === 0 && (
          <div className="p-8 text-center bg-[#181A22] rounded-2xl border border-white/10 space-y-2">
            <p className="text-white text-sm font-bold">No shoots match your filter.</p>
            <p className="text-xs text-[#A7A7B0]">
              Try changing the search keyword or create a new shoot.
            </p>
          </div>
        )}
      </div>

      {/* Safe Delete Confirmation Dialog */}
      <DeleteConfirmationModal
        isOpen={Boolean(projectToDelete)}
        projectName={projectToDelete?.businessName || ''}
        onCancel={() => setProjectToDelete(null)}
        onConfirm={() => {
          if (projectToDelete) {
            onDeleteProject(projectToDelete.id);
            setProjectToDelete(null);
          }
        }}
      />
    </div>
  );
};
