import React from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { ContentItem, MobileScreen } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';
import { PlatformGlyph } from './ProntVisuals';

interface HomePageProps {
  theme: ThemeConfig;
  contents: ContentItem[];
  onStartNewContent: () => void;
  onSelectContent: (item: ContentItem, targetScreen: MobileScreen) => void;
  onNavigate: (screen: MobileScreen) => void;
}

const STATUS_LABELS: Record<ContentItem['status'], string> = {
  draft: 'Draf Rencana',
  needs_fix: 'Perlu Perbaikan Jadwal',
  scheduled: 'Terjadwal Optimal',
  published: 'Sudah Tayang',
  evaluated: 'Sudah Dievaluasi',
};

export function HomePage({
  theme,
  contents,
  onStartNewContent,
  onSelectContent,
  onNavigate,
}: HomePageProps) {
  const needsFixItem = contents.find((c) => c.status === 'needs_fix');
  const publishedItems = contents.filter(
    (c) => c.status === 'published' || c.status === 'evaluated'
  );
  const scheduledItems = contents.filter((c) => c.status === 'scheduled');
  const totalReach = publishedItems.reduce((sum, c) => sum + (c.metrics?.reach ?? 0), 0);
  const avgEngagement =
    publishedItems.length > 0
      ? (
          publishedItems.reduce((sum, c) => sum + (c.metrics?.engagementRate ?? 0), 0) /
          publishedItems.length
        ).toFixed(1)
      : '0.0';

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Welcome / Quick Action Hero Card */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={theme.springTransition}
        className={`p-4 ${theme.cardRadius} ${theme.surfacePinkBg} ${theme.borderClass} ${theme.cardShadow}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className={`text-xs font-medium ${theme.mutedText}`}>
              Tim Kehumasan · Minggu Ini
            </p>
            <h2 className="font-display text-xl font-bold leading-snug mt-0.5">
              Ringkasan Aktivitas Konten
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('calendar')}
            className={`min-h-[44px] min-w-[44px] flex items-center justify-center ${theme.buttonRadius} ${theme.surfaceBg} ${theme.borderClass} transition-transform active:scale-95 cursor-pointer`}
            aria-label="Buka Kalender Konten"
          >
            <Calendar className="w-4 h-4" />
          </button>
        </div>

        {/* 2-Column Stat Summary */}
        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          <div className={`p-3 ${theme.id === 'bento' ? 'rounded-xl' : 'rounded-2xl'} ${theme.surfaceBg} ${theme.borderClass}`}>
            <p className={`text-[11px] ${theme.mutedText}`}>Total Jangkauan</p>
            <p className="font-mono-tabular text-lg font-bold mt-0.5">
              {(totalReach / 1000).toFixed(1)}K
            </p>
            <p className={`text-[11px] mt-0.5 ${theme.accentText}`}>
              {publishedItems.length} konten tayang
            </p>
          </div>
          <div className={`p-3 ${theme.id === 'bento' ? 'rounded-xl' : 'rounded-2xl'} ${theme.surfaceYellowBg} ${theme.borderClass}`}>
            <p className={`text-[11px] ${theme.mutedText}`}>Rata-rata Interaksi</p>
            <p className="font-mono-tabular text-lg font-bold mt-0.5">
              {avgEngagement}%
            </p>
            <p className={`text-[11px] mt-0.5 ${theme.mutedText}`}>
              {scheduledItems.length} siap tayang
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onStartNewContent}
          className={`mt-3.5 w-full min-h-[46px] px-4 py-2.5 flex items-center justify-center gap-2 text-sm transition-transform active:scale-[0.98] cursor-pointer ${theme.buttonRadius} ${theme.primaryBtn}`}
        >
          <Plus className="w-4 h-4" />
          <span>Rencanakan Konten Baru</span>
        </button>
      </motion.section>

      {/* Flowchart Decision Gate Alert (if any schedule is not optimal) */}
      {needsFixItem && (
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...theme.springTransition, delay: 0.06 }}
          className={`p-4 ${theme.cardRadius} ${theme.surfaceYellowBg} ${theme.borderClass} ${theme.cardShadow}`}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F09DBB]/55 flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4 text-[#241B20]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold">Jadwal Belum Optimal Terdeteksi</p>
              <p className="text-xs font-medium mt-0.5 truncate">{needsFixItem.title}</p>
              <p className={`text-[11.5px] leading-snug mt-1 ${theme.mutedText}`}>
                Slot {needsFixItem.scheduledDay} {needsFixItem.scheduledTime} WIB hanya memiliki skor{' '}
                <span className="font-mono-tabular font-semibold text-[#241B20]">
                  {needsFixItem.optimalScore}%
                </span>
                . Perbaiki sesuai jam aktif audiens.
              </p>
              <button
                type="button"
                onClick={() => onSelectContent(needsFixItem, 'schedule')}
                className={`mt-2.5 min-h-[40px] px-3.5 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-transform active:scale-95 ${theme.buttonRadius} ${theme.primaryBtn}`}
              >
                <span>Perbaiki Jadwal Publikasi</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.section>
      )}

      {/* Quick Access to Activity Modules */}
      <section className="space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="font-display text-sm font-bold">Alur Kerja Cepat</h3>
          <span className={`text-[11px] ${theme.mutedText}`}>Pilih Tahap</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Platform', sub: 'IG · TT · YT', screen: 'platforms' as MobileScreen },
            { label: 'Jam Aktif', sub: 'Analisis Audiens', screen: 'audience' as MobileScreen },
            { label: 'Evaluasi', sub: 'Rekomendasi', screen: 'evaluation' as MobileScreen },
          ].map((quick) => (
            <button
              key={quick.screen}
              type="button"
              onClick={() => onNavigate(quick.screen)}
              className={`min-h-[60px] p-2.5 text-left transition-transform active:scale-[0.97] cursor-pointer ${theme.buttonRadius} ${theme.surfaceBg} ${theme.borderClass} ${theme.cardShadow}`}
            >
              <p className="text-xs font-semibold leading-tight">{quick.label}</p>
              <p className={`text-[10.5px] mt-1 truncate ${theme.mutedText}`}>{quick.sub}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Active Content Pipeline */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="font-display text-sm font-bold">Daftar Konten Humas</h3>
          <span className={`font-mono-tabular text-xs ${theme.mutedText}`}>
            {contents.length} item
          </span>
        </div>

        <div className="space-y-2.5">
          {contents.map((item, idx) => {
            const targetScreen: MobileScreen =
              item.status === 'needs_fix' || item.status === 'draft'
                ? 'schedule'
                : item.status === 'scheduled'
                ? 'calendar'
                : item.status === 'published'
                ? 'monitoring'
                : 'evaluation';

            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.25 }}
                onClick={() => onSelectContent(item, targetScreen)}
                className={`w-full text-left p-3.5 transition-transform active:scale-[0.985] cursor-pointer ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass} ${theme.cardShadow}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className={`text-[11px] ${theme.mutedText} truncate`}>
                      {item.goal} · {item.contentType}
                    </p>
                    <p className="text-[13.5px] font-semibold leading-snug mt-0.5 line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1 pt-0.5">
                    {item.status === 'needs_fix' ? (
                      <Clock className="w-4 h-4 text-[#A63D67]" />
                    ) : item.status === 'published' || item.status === 'evaluated' ? (
                      <TrendingUp className="w-4 h-4 text-[#241B20]" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-[#241B20]" />
                    )}
                  </div>
                </div>

                {/* Unboxed metadata footer */}
                <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#241B20]/8">
                  <div className="flex items-center gap-2 text-[11px] text-[#5D4B53]">
                    <span className="flex items-center gap-1">
                      {item.platforms.map((p) => (
                        <PlatformGlyph key={p} platform={p} className="w-3.5 h-3.5" />
                      ))}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {item.scheduledDay}, {item.scheduledTime}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-semibold ${
                      item.status === 'needs_fix' ? 'text-[#9B2F5B]' : theme.mutedText
                    }`}
                  >
                    {STATUS_LABELS[item.status]}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
