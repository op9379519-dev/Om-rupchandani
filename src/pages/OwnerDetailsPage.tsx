import React, { useState } from 'react';
import { Plus, CheckCheck, Sparkles, Search } from 'lucide-react';
import { OwnerDetailItem } from '../types';
import { ChecklistItem } from '../components/ChecklistItem';
import { ProgressBar } from '../components/ProgressBar';

interface OwnerDetailsPageProps {
  ownerDetails: OwnerDetailItem[];
  businessName: string;
  onToggleItem: (id: string) => void;
  onUpdateValue: (id: string, value: string, notes?: string) => void;
  onAddCustomItem: (label: string, description?: string) => void;
  onDeleteCustomItem: (id: string) => void;
  onMarkAllCollected?: () => void;
}

export const OwnerDetailsPage: React.FC<OwnerDetailsPageProps> = ({
  ownerDetails,
  businessName,
  onToggleItem,
  onUpdateValue,
  onAddCustomItem,
  onDeleteCustomItem,
  onMarkAllCollected,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const collectedCount = ownerDetails.filter((item) => item.isCollected).length;
  const totalCount = ownerDetails.length;

  const filteredItems = ownerDetails.filter(
    (item) =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.value && item.value.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    onAddCustomItem(newLabel.trim(), newDescription.trim());
    setNewLabel('');
    setNewDescription('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5 pb-28">
      {/* Header Summary */}
      <div className="bg-[#181A22] rounded-3xl border border-white/10 p-5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
              OWNER DETAILS CHECKLIST
            </h1>
            <p className="text-xs text-[#A7A7B0] mt-0.5">
              Ask owner during shoot prep • Tap cards to enter data
            </p>
          </div>
          <span className="font-mono text-sm font-bold text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">
            {collectedCount}/{totalCount}
          </span>
        </div>

        <ProgressBar
          current={collectedCount}
          total={totalCount}
          variant="info"
          size="md"
          showNumbers={false}
          showPercentage={true}
        />

        {/* Quick Search & Add Button Bar */}
        <div className="flex items-center gap-2 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A7A7B0] absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search details (e.g. price, timing, discount)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            id="btn-add-custom-detail"
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs flex items-center gap-1.5 shadow-md tap-active shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>ADD CUSTOM DETAIL</span>
          </button>
        </div>
      </div>

      {/* Checklist items list */}
      <div className="space-y-3">
        {filteredItems.map((item) => (
          <ChecklistItem
            key={item.id}
            item={item}
            onToggle={onToggleItem}
            onUpdateValue={onUpdateValue}
            onDelete={onDeleteCustomItem}
          />
        ))}

        {filteredItems.length === 0 && (
          <div className="p-8 text-center bg-[#181A22] rounded-2xl border border-white/10 text-[#A7A7B0] text-xs">
            No matching questions found for "{searchQuery}".
          </div>
        )}
      </div>

      {/* Add Custom Detail Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-[#181A22] border border-white/20 rounded-3xl p-5 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">Add Custom Business Detail</h3>
            <form onSubmit={handleAddCustom} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                  Question / Label:
                </label>
                <input
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="e.g. WiFi password for customers, Banquet capacity..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#A7A7B0] mb-1">
                  Hint / Description (Optional):
                </label>
                <input
                  type="text"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="e.g. For reel caption or audience FAQ"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101117] border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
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
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs shadow-md"
                >
                  Add Detail
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
