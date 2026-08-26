import React, { useRef, useState } from 'react';
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  Video,
  Clock,
  Download,
  Upload,
  Trash2,
  RotateCcw,
  Sparkles,
  Check,
  ShieldAlert,
  User,
} from 'lucide-react';
import { AppSettings, BusinessCategory, ShootProject } from '../types';
import { BUSINESS_CATEGORIES } from '../data/categories';
import { createDemoProject } from '../data/demoProject';
import { downloadAllProjectsJson } from '../utils/export';

interface SettingsPageProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  allProjects: ShootProject[];
  onImportProjects: (projects: ShootProject[]) => void;
  onResetDemo: () => void;
  onClearAll: () => void;
  onOpenRules: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onUpdateSettings,
  allProjects,
  onImportProjects,
  onResetDemo,
  onClearAll,
  onOpenRules,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<string>('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed)) {
          onImportProjects(parsed);
          setImportStatus(`Successfully imported ${parsed.length} shoots!`);
        } else if (parsed && parsed.id && parsed.businessName) {
          onImportProjects([parsed, ...allProjects]);
          setImportStatus(`Successfully imported shoot "${parsed.businessName}"!`);
        } else {
          setImportStatus('Invalid JSON shoot file format.');
        }
        setTimeout(() => setImportStatus(''), 4000);
      } catch (err) {
        setImportStatus('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Hidden file importer */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileUpload}
        className="hidden"
      />

      <div className="pt-1">
        <h1 className="text-2xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
          SETTINGS & PREFERENCES
        </h1>
        <p className="text-xs text-[#A7A7B0] mt-0.5">
          Creator production defaults and data management
        </p>
      </div>

      {importStatus && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{importStatus}</span>
        </div>
      )}

      {/* Settings Sections Grid: 2-Columns on Desktop/Laptop, 1-Column on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Column: Shoot Defaults & Creator Signature */}
        <div className="space-y-5">
          {/* Production Defaults */}
          <section className="bg-[#181A22] rounded-2xl border border-white/10 p-5 space-y-4 shadow-lg">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-2">
              <Video className="w-4 h-4" />
              <span>Shoot Defaults</span>
            </h3>

            <div className="space-y-3.5 text-xs">
              {/* Default Video Duration */}
              <div>
                <label className="block font-bold text-white mb-1.5">
                  Default Recommended Video Clip Duration:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['3–5s (Fast hook)', '5–8s (Standard)', '8–12s (Deep process)'].map((opt) => {
                    const val = opt.split(' ')[0];
                    const isSel = settings.defaultVideoDuration === val;
                    return (
                      <button
                        key={opt}
                        onClick={() => onUpdateSettings({ ...settings, defaultVideoDuration: val })}
                        className={`p-2.5 rounded-xl border font-semibold text-center transition tap-active ${
                          isSel
                            ? 'bg-[#FF3B30]/20 border-[#FF3B30] text-white font-bold'
                            : 'bg-[#101117] border-white/10 text-[#A7A7B0] hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Default Resolution */}
              <div>
                <label className="block font-bold text-white mb-1.5">
                  Camera Resolution Guideline:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['4K 60fps (9:16 Vertical)', '1080p 60fps (Full HD)'].map((res) => {
                    const isSel = settings.defaultResolution === res;
                    return (
                      <button
                        key={res}
                        onClick={() => onUpdateSettings({ ...settings, defaultResolution: res })}
                        className={`p-2.5 rounded-xl border font-semibold text-center transition tap-active ${
                          isSel
                            ? 'bg-[#FF7A00]/20 border-[#FF7A00] text-white font-bold'
                            : 'bg-[#101117] border-white/10 text-[#A7A7B0] hover:text-white'
                        }`}
                      >
                        {res}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Default Business Category */}
              <div>
                <label className="block font-bold text-white mb-1.5">
                  Default Business Category for New Shoots:
                </label>
                <select
                  value={settings.defaultCategory}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      defaultCategory: e.target.value as BusinessCategory,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-[#FF3B30]"
                >
                  {BUSINESS_CATEGORIES.map((c) => (
                    <option key={c.category} value={c.category}>
                      {c.icon} {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Creator Profile Branding */}
          <section className="bg-[#181A22] rounded-2xl border border-white/10 p-5 space-y-4 shadow-lg">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Creator Signature</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-[#A7A7B0] mb-1">
                  Your Creator / Videographer Name:
                </label>
                <input
                  type="text"
                  value={settings.creatorName || ''}
                  onChange={(e) => onUpdateSettings({ ...settings, creatorName: e.target.value })}
                  placeholder="e.g. Om Rupchandani"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-[#FF3B30]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#A7A7B0] mb-1">
                  Your Instagram Portfolio:
                </label>
                <input
                  type="text"
                  value={settings.creatorInstagram || ''}
                  onChange={(e) => onUpdateSettings({ ...settings, creatorInstagram: e.target.value })}
                  placeholder="e.g. @om.creates"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-[#FF3B30]"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Backup, Reset & Privacy Rules */}
        <div className="space-y-5">
          {/* Data Backup & Restore */}
          <section className="bg-[#181A22] rounded-2xl border border-white/10 p-5 space-y-4 shadow-lg">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
              <span>💾 Backup & Migration</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => downloadAllProjectsJson(allProjects)}
                className="p-3 rounded-xl bg-[#222530] hover:bg-[#2C303E] border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-2 tap-active transition"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Export Projects (JSON)</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-3 rounded-xl bg-[#222530] hover:bg-[#2C303E] border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-2 tap-active transition"
              >
                <Upload className="w-4 h-4 text-[#FF7A00]" />
                <span>Import Projects File</span>
              </button>
            </div>
          </section>

          {/* Reset & Emergency Actions */}
          <section className="bg-[#181A22] rounded-2xl border border-rose-500/20 p-5 space-y-3 shadow-lg">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-400 flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              <span>Data Reset Controls</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => {
                  if (window.confirm('Reset demo shoot data (Crispy Bites Cafe)?')) {
                    onResetDemo();
                  }
                }}
                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <RotateCcw className="w-4 h-4 text-[#FF7A00]" />
                <span>Reload Demo Project</span>
              </button>

              <button
                onClick={() => {
                  if (
                    window.confirm(
                      'Are you sure you want to clear all local data? This will erase saved shoot takes.'
                    )
                  ) {
                    onClearAll();
                  }
                }}
                className="p-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear Local Storage</span>
              </button>
            </div>
          </section>

          {/* Shooting Rules card */}
          <div
            onClick={onOpenRules}
            className="p-4 rounded-2xl bg-[#181A22] border border-white/10 hover:border-[#FF3B30]/40 cursor-pointer transition flex items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#FF3B30]/20 text-[#FF3B30] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#FF7A00] transition">
                  Recording Rules & Privacy Guidelines
                </h4>
                <p className="text-[11px] text-[#A7A7B0]">
                  View 9:16 framing, lighting & customer permission tips
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
