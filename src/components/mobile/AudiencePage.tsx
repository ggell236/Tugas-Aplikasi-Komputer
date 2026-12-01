import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import { ContentItem, PlatformId } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';
import { AUDIENCE_ACTIVITY_BY_PLATFORM, PLATFORMS_DATA } from '../../data/prontData';
import { PlatformGlyph } from './ProntVisuals';

interface AudiencePageProps {
  theme: ThemeConfig;
  activeContent: ContentItem;
  onApplyPeakHour: (time: string) => void;
  onNext: () => void;
}

export function AudiencePage({
  theme,
  activeContent,
  onApplyPeakHour,
  onNext,
}: AudiencePageProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>(
    activeContent.platforms[0] ?? 'instagram'
  );

  const hourlyData = AUDIENCE_ACTIVITY_BY_PLATFORM[selectedPlatform];
  const peakSlot = hourlyData.reduce((best, curr) => (curr.score > best.score ? curr : best), hourlyData[0]);

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Segment Header */}
      <section className={`p-3.5 ${theme.cardRadius} ${theme.surfacePinkBg} ${theme.borderClass}`}>
        <p className={`text-[11px] font-medium ${theme.mutedText}`}>
          Segmen Audiens Terpilih
        </p>
        <p className="text-sm font-bold mt-0.5">{activeContent.audience}</p>
        <p className={`text-[11.5px] mt-1 ${theme.mutedText}`}>
          Data pola interaksi 30 hari terakhir untuk menentukan jam tayang paling efektif.
        </p>
      </section>

      {/* Platform Tabs */}
      <div className={`p-1 grid grid-cols-3 gap-1 ${theme.buttonRadius} ${theme.surfaceBg} ${theme.borderClass}`}>
        {(['instagram', 'tiktok', 'youtube'] as PlatformId[]).map((pid) => {
          const active = selectedPlatform === pid;
          return (
            <button
              key={pid}
              type="button"
              onClick={() => setSelectedPlatform(pid)}
              className={`min-h-[42px] px-2 flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${theme.buttonRadius} ${
                active ? 'bg-[#241B20] text-[#FBF4EB]' : theme.mutedText
              }`}
            >
              <PlatformGlyph platform={pid} className="w-3.5 h-3.5" />
              <span>{PLATFORMS_DATA[pid].name}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Hourly Activity Chart */}
      <section className={`p-4 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass} ${theme.cardShadow}`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display text-sm font-bold">Kurva Waktu Aktif</h2>
            <p className={`text-[11px] ${theme.mutedText}`}>Zona waktu WIB (24 jam)</p>
          </div>
          <div className="text-right">
            <p className={`text-[10.5px] ${theme.mutedText}`}>Jam Puncak</p>
            <p className="font-mono-tabular text-sm font-bold text-[#9B2F5B]">
              {peakSlot.hour} · {peakSlot.score}%
            </p>
          </div>
        </div>

        <div className="space-y-2.5 pt-1">
          {hourlyData.map((slot, idx) => {
            const isPeak = slot.score >= 85;
            return (
              <div key={slot.hour} className="flex items-center gap-2.5">
                <span className="font-mono-tabular text-[11.5px] font-semibold w-11 shrink-0">
                  {slot.hour}
                </span>
                <div className="flex-1 h-7 rounded-xl bg-[#241B20]/6 overflow-hidden relative flex items-center">
                  <motion.div
                    key={`${selectedPlatform}-${slot.hour}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: slot.score / 100 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ transformOrigin: 'left' }}
                    className={`h-full w-full rounded-xl ${
                      isPeak ? 'bg-[#F09DBB]' : 'bg-[#F4C3D1]/60'
                    }`}
                  />
                  <span className="absolute left-2.5 text-[10.5px] font-medium text-[#241B20] truncate pr-10">
                    {slot.label}
                  </span>
                </div>
                <span className="font-mono-tabular text-xs font-bold w-9 text-right shrink-0">
                  {slot.score}%
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Insight Recommendation Box */}
      <section className={`p-4 ${theme.cardRadius} ${theme.surfaceYellowBg} ${theme.borderClass}`}>
        <div className="flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#241B20]" />
          <div className="text-xs space-y-1">
            <p className="font-bold">Rekomendasi Waktu Aktif</p>
            <p className={`leading-relaxed ${theme.mutedText}`}>
              Audiens {PLATFORMS_DATA[selectedPlatform].name} paling responsif pada pukul{' '}
              <span className="font-mono-tabular font-semibold text-[#241B20]">
                {peakSlot.hour} WIB
              </span>{' '}
              ({peakSlot.label}). Hindari unggah konten prioritas di bawah pukul 11:00 WIB.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-2">
        <button
          type="button"
          onClick={() => {
            onApplyPeakHour(peakSlot.hour);
            onNext();
          }}
          className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer transition-transform active:scale-[0.98] ${theme.buttonRadius} ${theme.primaryBtn}`}
        >
          <Clock className="w-4 h-4" />
          <span>Gunakan Jam {peakSlot.hour} &amp; Jadwalkan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
