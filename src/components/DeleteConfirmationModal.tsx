import React from 'react';
import { Trash2, AlertTriangle, X } from 'lucide-react';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  projectName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  projectName,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-[#181A22] border border-white/15 rounded-2xl p-6 shadow-2xl space-y-5 text-white relative">
        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-[#A7A7B0] hover:text-white p-1 rounded-lg hover:bg-white/5 transition"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Warning Icon */}
        <div className="w-12 h-12 rounded-2xl bg-[#FF3B30]/15 text-[#FF3B30] flex items-center justify-center border border-[#FF3B30]/30 mx-auto">
          <Trash2 className="w-6 h-6" />
        </div>

        {/* Text */}
        <div className="text-center space-y-2">
          <h3 className="text-lg font-bold text-white font-['Plus_Jakarta_Sans']">
            Delete this project?
          </h3>
          <p className="text-xs text-[#FF3B30] font-semibold bg-[#FF3B30]/10 py-1 px-3 rounded-lg inline-block">
            {projectName}
          </p>
          <p className="text-xs text-[#A7A7B0] leading-relaxed pt-1">
            This will permanently remove its saved information and media from this device.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            id="modal-cancel-delete-btn"
            type="button"
            onClick={onCancel}
            className="py-3 px-4 rounded-xl bg-[#222530] hover:bg-[#2C3040] text-white font-semibold text-xs tracking-wider uppercase border border-white/10 transition tap-active flex items-center justify-center"
          >
            CANCEL
          </button>
          <button
            id="modal-confirm-delete-btn"
            type="button"
            onClick={onConfirm}
            className="py-3 px-4 rounded-xl bg-[#FF3B30] hover:bg-[#E02E24] text-white font-bold text-xs tracking-wider uppercase shadow-lg shadow-[#FF3B30]/30 transition tap-active flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>DELETE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
