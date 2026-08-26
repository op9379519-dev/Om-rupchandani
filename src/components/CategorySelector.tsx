import React from 'react';
import { BusinessCategory } from '../types';
import { BUSINESS_CATEGORIES } from '../data/categories';

interface CategorySelectorProps {
  selectedCategory: BusinessCategory;
  onSelectCategory: (category: BusinessCategory) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-wider text-[#A7A7B0]">
        Business Category <span className="text-[#FF3B30]">*</span>
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {BUSINESS_CATEGORIES.map((item) => {
          const isSelected = selectedCategory === item.category;
          return (
            <button
              key={item.category}
              type="button"
              id={`cat-btn-${item.category.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onSelectCategory(item.category)}
              className={`p-3 rounded-xl border text-left transition-all tap-active flex items-start gap-2.5 ${
                isSelected
                  ? 'bg-[#181A22] border-[#FF3B30] ring-1 ring-[#FF3B30]/50 shadow-md shadow-[#FF3B30]/10'
                  : 'bg-[#12131A] border-white/10 hover:border-white/20 hover:bg-[#181A22]'
              }`}
            >
              <span className="text-xl shrink-0 mt-0.5">{item.icon}</span>
              <div className="min-w-0">
                <span
                  className={`block text-xs sm:text-sm font-bold truncate ${
                    isSelected ? 'text-white' : 'text-white/80'
                  }`}
                >
                  {item.label}
                </span>
                <span className="block text-[10px] text-[#A7A7B0] truncate leading-tight mt-0.5">
                  {item.tagline}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
