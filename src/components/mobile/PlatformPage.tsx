import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { ContentItem, PlatformId } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';
import { PLATFORMS_DATA } from '../../data/prontData';
import { PlatformGlyph } from './ProntVisuals';

interface PlatformPageProps {
  theme: ThemeConfig;
  activeContent: ContentItem;
  onUpdatePlatforms: (platforms: PlatformId[]) => void;
  onNext: () => void;
}

const PLATFORM_ORDER: PlatformId[] = ['instagram', 'tiktok', 'youtube'];

export function PlatformPage({
  theme,
  activeContent,
  onUpdatePlatforms,
  onNext,
}: PlatformPageProps) {
  const togglePlatform = (id: PlatformId) => {
    const exists = activeContent.platforms.includes(id);
    if (exists && activeContent.platforms.length === 1) {
      return; // Ensure at least 1 platform stays active
    }
    const next = exists
      ? activeContent.platforms.filter((p) => p !== id)
      : [...activeContent.platforms, id];
    onUpdatePlatforms(next);
  };

  const totalAudienceReachShare = activeContent.platforms.reduce(
    (sum, p) => sum + PLATFORMS_DATA[p].audienceShare,
    0
  );

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Context Card */}
      <section className={`p-3.5 ${theme.cardRadius} ${theme.surfaceYellowBg} ${theme.borderClass}`}>
        <p className={`text-[11px] font-medium ${theme.mutedText}`}>
          Konten Aktif · {activeContent.contentType}
        </p>
        <p className="text-sm font-bold leading-snug mt-0.5 line-clamp-2">
          {activeContent.title}
        </p>
        <p className={`text-[11.5px] mt-1 ${theme.mutedText}`}>
          Target: {activeContent.audience}
        </p>
      </section>

      {/* Platform Multi-Select Cards */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="font-display text-sm font-bold">Pilih Saluran Publikasi</h2>
          <span className="font-mono-tabular text-xs font-semibold">
            {activeContent.platforms.length}/3 aktif
          </span>
        </div>

        {PLATFORM_ORDER.map((pid, idx) => {
          const info = PLATFORMS_DATA[pid];
          const isSelected = activeContent.platforms.includes(pid);

          return (
            <motion.button
              key={pid}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...theme.springTransition, delay: idx * 0.05 }}
              onClick={() => togglePlatform(pid)}
              className={`w-full text-left p-4 transition-all cursor-pointer ${theme.cardRadius} ${theme.borderClass} ${theme.cardShadow} ${
                isSelected ? theme.surfacePinkBg : theme.surfaceBg
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#241B20] text-[#FBF4EB]' : 'bg-[#F4C3D1]/45 text-[#241B20]'
                    }`}
                  >
                    <PlatformGlyph platform={pid} className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">{info.name}</p>
                    <p className={`text-[11.5px] mt-0.5 ${theme.mutedText}`}>
                      {info.handle} · Puncak {info.peakWindow}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                    isSelected
                      ? 'bg-[#241B20] border-[#241B20] text-[#FBF4EB]'
                      : 'border-[#241B20]/20 bg-white/70 text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4" />
                </div>
              </div>

              <p className={`text-xs leading-relaxed mt-3 ${theme.mutedText}`}>
                {info.description}
              </p>

              <div className="mt-2.5 pt-2.5 border-t border-[#241B20]/10 flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#3D2E35] truncate pr-2">
                  Format: {info.bestFormats.join(' · ')}
                </span>
                <span className="font-mono-tabular font-semibold shrink-0">
                  {info.audienceShare}% pangsa
                </span>
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Combined Coverage Bar */}
      <section className={`p-4 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass}`}>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold">Cakupan Potensi Audiens</span>
          <span className="font-mono-tabular font-bold">{totalAudienceReachShare}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#241B20]/8 overflow-hidden">
          <motion.div
            animate={{ width: `${totalAudienceReachShare}%` }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-full rounded-full bg-[#F09DBB]"
          />
        </div>
      </section>

      <button
        type="button"
        onClick={onNext}
        className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer transition-transform active:scale-[0.98] ${theme.buttonRadius} ${theme.primaryBtn}`}
      >
        <span>Analisis Waktu Aktif Audiens</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
