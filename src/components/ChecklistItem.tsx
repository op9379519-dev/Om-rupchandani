import React, { useState } from 'react';
import { Check, Edit3, Trash2, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { OwnerDetailItem } from '../types';

interface ChecklistItemProps {
  item: OwnerDetailItem;
  onToggle: (id: string) => void;
  onUpdateValue: (id: string, value: string, notes?: string) => void;
  onDelete?: (id: string) => void;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({
  item,
  onToggle,
  onUpdateValue,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [val, setVal] = useState(item.value || '');
  const [note, setNote] = useState(item.notes || '');
  const [showNotes, setShowNotes] = useState(Boolean(item.notes));

  const handleSave = () => {
    onUpdateValue(item.id, val, note);
    setIsEditing(false);
  };

  const handleQuickCollectToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle(item.id);
  };

  return (
    <div
      className={`w-full rounded-2xl border transition-all duration-200 overflow-hidden ${
        item.isCollected
          ? 'bg-[#181A22] border-[#22C55E]/40 shadow-sm'
          : 'bg-[#14151C] border-white/10 hover:border-white/20'
      }`}
    >
      {/* Header clickable row */}
      <div className="p-4 flex items-start gap-3.5">
        {/* Large Checkbox Touch Target (min 44px) */}
        <button
          id={`toggle-item-${item.id}`}
          onClick={handleQuickCollectToggle}
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all tap-active ${
            item.isCollected
              ? 'bg-[#22C55E] text-black font-extrabold shadow-md shadow-[#22C55E]/30 scale-105'
              : 'bg-[#1E202B] border border-white/20 text-[#A7A7B0] hover:border-white/40'
          }`}
          aria-label={item.isCollected ? 'Mark as Not Collected' : 'Mark as Collected'}
        >
          {item.isCollected ? (
            <Check className="w-5 h-5 stroke-[3] text-black" />
          ) : (
            <span className="w-4 h-4 rounded-md border border-white/30 block" />
          )}
        </button>

        {/* Text & Content */}
        <div className="flex-1 min-w-0" onClick={() => setIsEditing(!isEditing)}>
          <div className="flex items-center justify-between gap-2">
            <h4
              className={`text-sm sm:text-base font-bold tracking-tight font-['Plus_Jakarta_Sans'] ${
                item.isCollected ? 'text-white' : 'text-white/90'
              }`}
            >
              {item.label}
            </h4>

            <div className="flex items-center gap-1">
              <span
                className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                  item.isCollected
                    ? 'bg-[#22C55E]/15 text-[#22C55E]'
                    : 'bg-white/5 text-[#A7A7B0]'
                }`}
              >
                {item.isCollected ? 'Collected ✅' : 'Not Collected ☐'}
              </span>
            </div>
          </div>

          {item.description && (
            <p className="text-xs text-[#A7A7B0] mt-0.5 leading-relaxed">
              {item.description}
            </p>
          )}

          {/* Render value if entered */}
          {item.value && !isEditing && (
            <div className="mt-2.5 p-2.5 rounded-xl bg-[#0B0B0F] border border-white/10 text-xs sm:text-sm text-white font-medium break-words">
              <span className="text-[#FF7A00] font-semibold block text-[10px] uppercase tracking-wider mb-0.5">
                Recorded Data:
              </span>
              {item.value}
            </div>
          )}

          {/* Render note if attached */}
          {item.notes && !isEditing && (
            <div className="mt-1.5 flex items-start gap-1.5 text-xs text-[#A7A7B0] italic">
              <MessageSquare className="w-3.5 h-3.5 text-[#FF7A00] shrink-0 mt-0.5" />
              <span>Note: {item.notes}</span>
            </div>
          )}
        </div>

        {/* Quick Edit Toggle Icon */}
        <button
          id={`edit-btn-${item.id}`}
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 text-[#A7A7B0] hover:text-white rounded-lg bg-white/5 hover:bg-white/10 shrink-0"
          aria-label="Edit Detail"
        >
          {isEditing ? <ChevronUp className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
        </button>
      </div>

      {/* Inline Editor Drawer */}
      {isEditing && (
        <div className="px-4 pb-4 pt-1 border-t border-white/10 bg-[#101117] space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
              Enter Value / Details:
            </label>
            <textarea
              id={`input-val-${item.id}`}
              rows={2}
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder={`e.g. ${item.description || 'Details...'}`}
              className="w-full px-3 py-2 rounded-xl bg-[#181A22] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30] resize-none"
            />
          </div>

          {showNotes ? (
            <div>
              <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                Private Shooting Note / Tip:
              </label>
              <input
                id={`input-note-${item.id}`}
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Owner stressed on mentioning student ID offer"
                className="w-full px-3 py-2 rounded-xl bg-[#181A22] border border-white/15 text-white text-xs focus:outline-none focus:border-[#FF7A00]"
              />
            </div>
          ) : (
            <button
              onClick={() => setShowNotes(true)}
              className="text-xs text-[#FF7A00] font-semibold hover:underline flex items-center gap-1"
            >
              + Add Private Shooting Note
            </button>
          )}

          <div className="flex items-center justify-between pt-1">
            {item.isCustom && onDelete ? (
              <button
                id={`delete-custom-${item.id}`}
                onClick={() => onDelete(item.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            ) : <div />}

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-medium text-[#A7A7B0] hover:text-white"
              >
                Cancel
              </button>
              <button
                id={`save-item-${item.id}`}
                onClick={handleSave}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-xs font-bold text-white shadow-md tap-active"
              >
                Save Detail
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
