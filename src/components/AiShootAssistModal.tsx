import React, { useState } from 'react';
import { Sparkles, X, Plus, Check, ArrowRight, Lightbulb, Film, Camera } from 'lucide-react';
import { BusinessCategory, ShootProject, VideoShotItem, PhotoShotItem } from '../types';
import { generateAiShootPlan } from '../data/categories';

interface AiShootAssistModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCategory?: BusinessCategory;
  onApplyPlan?: (plan: ReturnType<typeof generateAiShootPlan>) => void;
}

export const AiShootAssistModal: React.FC<AiShootAssistModalProps> = ({
  isOpen,
  onClose,
  currentCategory = 'Cafe',
  onApplyPlan,
}) => {
  const [prompt, setPrompt] = useState('');
  const [generatedPlan, setGeneratedPlan] = useState<ReturnType<typeof generateAiShootPlan> | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = (customPrompt?: string) => {
    const textToUse = customPrompt || prompt;
    if (!textToUse.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      const plan = generateAiShootPlan(textToUse, currentCategory);
      setGeneratedPlan(plan);
      setIsGenerating(false);
    }, 350);
  };

  const samplePrompts = [
    'I am promoting a momo cafe with fiery red sauces and steamed platters',
    'Woodfired sourdough pizza bistro with cheese pull action',
    'Vintage thrift store boutique with affordable Y2K fashion',
    'Gourmet smash burger joint with cheese lava pour',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-xl bg-[#181A22] border border-white/15 rounded-3xl p-6 shadow-2xl space-y-5 overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF3B30] to-[#FF7A00] flex items-center justify-center text-white shadow-md shadow-[#FF3B30]/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white tracking-tight font-['Plus_Jakarta_Sans']">
                AI SHOOT ASSISTANT
              </h3>
              <p className="text-xs text-[#A7A7B0]">Smart custom shot generator</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#A7A7B0] hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input prompt area */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#A7A7B0]">
            Describe your shoot / business concept:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="e.g. I am promoting a momo cafe with live steaming counter..."
              className="flex-1 px-4 py-3 rounded-xl bg-[#101117] border border-white/15 text-white text-sm focus:outline-none focus:border-[#FF3B30]"
            />
            <button
              onClick={() => handleGenerate()}
              disabled={!prompt.trim() || isGenerating}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-xs tracking-wide shadow-md shadow-[#FF3B30]/30 tap-active disabled:opacity-50 shrink-0 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGenerating ? 'Generating...' : 'Generate ✨'}</span>
            </button>
          </div>

          {/* Preset quick ideas */}
          {!generatedPlan && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[11px] font-semibold text-[#A7A7B0] flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 text-[#FF7A00]" />
                Try quick ideas:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {samplePrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setPrompt(p);
                      handleGenerate(p);
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition text-left"
                  >
                    "{p.substring(0, 38)}..."
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Generated Output Showcase */}
        {generatedPlan && (
          <div className="space-y-4 pt-2 border-t border-white/10">
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#FF3B30]/15 to-[#FF7A00]/10 border border-[#FF7A00]/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF7A00] block">
                  AI Target Strategy:
                </span>
                <span className="text-sm font-extrabold text-white">
                  {generatedPlan.detectedSubtype}
                </span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-[#FF7A00]/20 text-[#FF7A00] font-bold">
                🎯 {generatedPlan.heroItemSuggestion}
              </span>
            </div>

            {/* Smart Owner Questions */}
            {generatedPlan.customOwnerQuestions.length > 0 && (
              <div className="space-y-2 bg-[#101117] p-3.5 rounded-2xl border border-white/5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <span>❓ Suggested Owner Questions</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-white/90">
                  {generatedPlan.customOwnerQuestions.map((q, i) => (
                    <li key={i} className="flex items-start gap-2 bg-[#181A22] p-2 rounded-xl">
                      <span className="text-[#FF7A00] font-bold">Q{i + 1}.</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Suggested Video Viral Shots */}
            {generatedPlan.customVideoShots.length > 0 && (
              <div className="space-y-2 bg-[#101117] p-3.5 rounded-2xl border border-white/5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF3B30] flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5" />
                  <span>🎥 Recommended High-Retention Video Shots</span>
                </h4>
                <div className="space-y-2">
                  {generatedPlan.customVideoShots.map((shot, i) => (
                    <div key={i} className="bg-[#181A22] p-2.5 rounded-xl border border-white/5 text-xs">
                      <div className="flex items-center justify-between font-bold text-white mb-0.5">
                        <span>{shot.name}</span>
                        <span className="text-[#FF7A00] font-mono text-[11px]">{shot.duration}</span>
                      </div>
                      <p className="text-[#A7A7B0] text-[11px]">{shot.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Critical Reminders */}
            {generatedPlan.criticalReminders.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                <span className="font-bold block mb-1">🚨 Pro Director Note:</span>
                {generatedPlan.criticalReminders.map((rem, i) => (
                  <p key={i}>• {rem}</p>
                ))}
              </div>
            )}

            {/* Apply Button */}
            {onApplyPlan && (
              <button
                onClick={() => {
                  onApplyPlan(generatedPlan);
                  onClose();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF3B30] to-[#FF7A00] text-white font-bold text-sm shadow-lg shadow-[#FF3B30]/30 tap-active flex items-center justify-center gap-2"
              >
                <span>APPLY SMART SHOTS TO THIS SHOOT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
