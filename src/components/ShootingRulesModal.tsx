import React from 'react';
import { ShieldAlert, Video, X, CheckCircle2, Sparkles } from 'lucide-react';

interface ShootingRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShootingRulesModal: React.FC<ShootingRulesModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-lg bg-[#181A22] border border-white/15 rounded-3xl p-6 shadow-2xl space-y-5 overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF3B30] to-[#FF7A00] flex items-center justify-center text-white shadow-md shadow-[#FF3B30]/30">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
                PRO SHOOTING RULES
              </h3>
              <p className="text-xs text-[#A7A7B0]">Creator production guidelines</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#A7A7B0] hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section 1: Recording Rules */}
        <div className="p-4 rounded-2xl bg-[#12131A] border border-white/10 space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#FF7A00] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>📱 RECORDING STANDARDS</span>
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/90">
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>9:16 Vertical</strong> orientation</span>
            </li>
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>4K 60fps</strong> if available</span>
            </li>
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>5–8 seconds</strong> per clip</span>
            </li>
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>Wipe lens clean</strong> before shooting</span>
            </li>
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>Keep phone stable</strong> (2-hand grip)</span>
            </li>
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>No digital zoom</strong> (step closer)</span>
            </li>
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>Use natural / warm light</strong></span>
            </li>
            <li className="flex items-center gap-2 bg-[#181A22] p-2.5 rounded-xl border border-white/5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span><strong>Record 2+ takes</strong> of hero dishes</span>
            </li>
          </ul>
        </div>

        {/* Section 2: Privacy & People Reminder */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-amber-400 font-bold">
            <ShieldAlert className="w-4 h-4" />
            <span>⚠️ PEOPLE & PRIVACY REMINDER</span>
          </div>
          <p className="text-amber-200/90 leading-relaxed">
            • Always ask verbal permission before recording customers or staff.
            <br />
            • Avoid focusing on recognizable faces of dining customers without clear consent.
            <br />
            • Staff / cooking demonstrations should only be filmed after confirming with management.
          </p>
        </div>

        {/* Got it button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-sm shadow-lg shadow-[#FF3B30]/30 tap-active"
        >
          GOT IT, READY TO SHOOT 🚀
        </button>
      </div>
    </div>
  );
};
