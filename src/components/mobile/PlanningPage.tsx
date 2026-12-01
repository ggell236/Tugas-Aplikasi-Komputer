import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, FileText, Lightbulb, Target, Users } from 'lucide-react';
import { ContentItem } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';
import { AUDIENCES_LIST, CONTENT_TYPES_LIST, GOALS_LIST } from '../../data/prontData';

interface PlanningPageProps {
  theme: ThemeConfig;
  activeContent: ContentItem;
  onUpdateContent: (patch: Partial<ContentItem>) => void;
  onCreateNewDraft: (draft: {
    title: string;
    goal: string;
    audience: string;
    contentType: string;
    ideaSummary: string;
  }) => void;
  onNext: () => void;
}

export function PlanningPage({
  theme,
  activeContent,
  onUpdateContent,
  onCreateNewDraft,
  onNext,
}: PlanningPageProps) {
  const [title, setTitle] = useState(activeContent.title);
  const [goal, setGoal] = useState(activeContent.goal);
  const [audience, setAudience] = useState(activeContent.audience);
  const [contentType, setContentType] = useState(activeContent.contentType);
  const [ideaSummary, setIdeaSummary] = useState(activeContent.ideaSummary);
  const [mode, setMode] = useState<'edit' | 'new'>('edit');

  const handleSaveAndContinue = () => {
    const cleanTitle = title.trim() || 'Kampanye Humas Baru';
    const cleanIdea = ideaSummary.trim() || 'Pesan utama kehumasan yang ringkas dan informatif.';
    if (mode === 'new') {
      onCreateNewDraft({
        title: cleanTitle,
        goal,
        audience,
        contentType,
        ideaSummary: cleanIdea,
      });
    } else {
      onUpdateContent({
        title: cleanTitle,
        goal,
        audience,
        contentType,
        ideaSummary: cleanIdea,
      });
    }
    onNext();
  };

  const handleSwitchMode = (nextMode: 'edit' | 'new') => {
    setMode(nextMode);
    if (nextMode === 'new') {
      setTitle('');
      setIdeaSummary('');
    } else {
      setTitle(activeContent.title);
      setGoal(activeContent.goal);
      setAudience(activeContent.audience);
      setContentType(activeContent.contentType);
      setIdeaSummary(activeContent.ideaSummary);
    }
  };

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Mode Switcher */}
      <div className={`p-1 grid grid-cols-2 gap-1 ${theme.buttonRadius} ${theme.surfaceBg} ${theme.borderClass}`}>
        <button
          type="button"
          onClick={() => handleSwitchMode('edit')}
          className={`min-h-[40px] text-xs font-semibold transition-colors cursor-pointer ${theme.buttonRadius} ${
            mode === 'edit' ? 'bg-[#F09DBB] text-[#241B20]' : `${theme.mutedText}`
          }`}
        >
          Sunting Konten Aktif
        </button>
        <button
          type="button"
          onClick={() => handleSwitchMode('new')}
          className={`min-h-[40px] text-xs font-semibold transition-colors cursor-pointer ${theme.buttonRadius} ${
            mode === 'new' ? 'bg-[#F09DBB] text-[#241B20]' : `${theme.mutedText}`
          }`}
        >
          Buat Konten Baru
        </button>
      </div>

      {/* Flowchart Steps 1 & 2: Tujuan & Target Audiens */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={theme.springTransition}
        className={`p-4 space-y-3.5 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass} ${theme.cardShadow}`}
      >
        <div>
          <label
            htmlFor="pront-title"
            className="flex items-center gap-2 text-xs font-bold mb-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Judul Kampanye / Konten</span>
          </label>
          <input
            id="pront-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Sosialisasi Layanan Terpadu 2026"
            className={`w-full min-h-[44px] px-3.5 py-2 text-xs font-medium bg-white/80 text-[#241B20] placeholder:text-[#8E7A83] focus:outline-none focus:ring-2 focus:ring-[#F09DBB] ${theme.buttonRadius} ${theme.borderClass}`}
          />
        </div>

        <div>
          <p className="flex items-center gap-2 text-xs font-bold mb-2">
            <Target className="w-3.5 h-3.5" />
            <span>01. Menentukan Tujuan Konten</span>
          </p>
          <div className="space-y-1.5">
            {GOALS_LIST.map((g) => {
              const selected = goal === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGoal(g)}
                  className={`w-full min-h-[42px] px-3 py-2 flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${theme.buttonRadius} border ${
                    selected
                      ? 'bg-[#F4C3D1]/65 border-[#241B20]/30 font-semibold text-[#241B20]'
                      : 'bg-white/60 border-[#241B20]/10 text-[#4D3D44] hover:bg-white'
                  }`}
                >
                  <span className="truncate pr-2">{g}</span>
                  {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Flowchart Step 2: Target Audiens */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...theme.springTransition, delay: 0.05 }}
        className={`p-4 space-y-2.5 ${theme.cardRadius} ${theme.surfaceYellowBg} ${theme.borderClass} ${theme.cardShadow}`}
      >
        <p className="flex items-center gap-2 text-xs font-bold">
          <Users className="w-3.5 h-3.5" />
          <span>02. Mengidentifikasi Target Audiens</span>
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {AUDIENCES_LIST.map((aud) => {
            const selected = audience === aud;
            return (
              <button
                key={aud}
                type="button"
                onClick={() => setAudience(aud)}
                className={`w-full min-h-[42px] px-3 py-2 flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${theme.buttonRadius} border ${
                  selected
                    ? 'bg-[#241B20] text-[#FBF4EB] border-[#241B20] font-semibold'
                    : 'bg-[#FFFDF9]/85 border-[#241B20]/10 text-[#3B2E34] hover:bg-white'
                }`}
              >
                <span className="truncate pr-2">{aud}</span>
                {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* Flowchart Step 4: Ide dan Jenis Konten */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...theme.springTransition, delay: 0.1 }}
        className={`p-4 space-y-3 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass} ${theme.cardShadow}`}
      >
        <p className="flex items-center gap-2 text-xs font-bold">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>03. Ide dan Jenis Konten</span>
        </p>

        <div className="flex flex-wrap gap-1.5">
          {CONTENT_TYPES_LIST.map((type) => {
            const active = contentType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setContentType(type)}
                className={`min-h-[38px] px-3 py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${theme.buttonRadius} border ${
                  active
                    ? 'bg-[#F09DBB] border-[#241B20]/25 text-[#241B20] font-semibold'
                    : 'bg-white/70 border-[#241B20]/12 text-[#524048]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <div>
          <label htmlFor="pront-idea" className={`block text-[11.5px] font-semibold mb-1.5 ${theme.mutedText}`}>
            Ringkasan Ide &amp; Pesan Kunci Humas
          </label>
          <textarea
            id="pront-idea"
            rows={3}
            value={ideaSummary}
            onChange={(e) => setIdeaSummary(e.target.value)}
            placeholder="Tuliskan poin narasi utama, sudut pandang visual, dan ajakan bertindak..."
            className={`w-full p-3 text-xs leading-relaxed bg-white/80 text-[#241B20] placeholder:text-[#8E7A83] focus:outline-none focus:ring-2 focus:ring-[#F09DBB] ${theme.buttonRadius} ${theme.borderClass}`}
          />
        </div>
      </motion.section>

      <button
        type="button"
        onClick={handleSaveAndContinue}
        className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer transition-transform active:scale-[0.98] ${theme.buttonRadius} ${theme.primaryBtn}`}
      >
        <span>Lanjut: Pilih Platform Media Sosial</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
