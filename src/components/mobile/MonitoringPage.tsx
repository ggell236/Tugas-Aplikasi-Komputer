import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bookmark, Eye, Heart, MessageCircle, RefreshCw, Share2 } from 'lucide-react';
import { ContentItem } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';
import { PlatformGlyph } from './ProntVisuals';

interface MonitoringPageProps {
  theme: ThemeConfig;
  contents: ContentItem[];
  activeContent: ContentItem;
  onSelectContent: (item: ContentItem) => void;
  onBoostMetrics: (id: string) => void;
  onGoToEvaluation: () => void;
}

export function MonitoringPage({
  theme,
  contents,
  activeContent,
  onSelectContent,
  onBoostMetrics,
  onGoToEvaluation,
}: MonitoringPageProps) {
  const [chartTab, setChartTab] = useState<'reach' | 'engagement'>('reach');
  const publishedList = contents.filter(
    (c) => c.status === 'published' || c.status === 'evaluated'
  );

  const inspected =
    activeContent.status === 'published' || activeContent.status === 'evaluated'
      ? activeContent
      : publishedList[0] ?? activeContent;

  const m = inspected.metrics ?? {
    reach: 21400,
    impressions: 28900,
    engagementRate: 6.4,
    likes: 1120,
    comments: 148,
    shares: 230,
    saves: 310,
    avgWatchSeconds: 34,
  };

  const hourlyPerformance =
    chartTab === 'reach'
      ? [18, 34, 58, 82, 95, 76, 61]
      : [24, 42, 68, 91, 88, 74, 56];

  const labels = ['+1j', '+3j', '+6j', '+12j', '+24j', '+48j', '+72j'];

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Published Content Switcher */}
      <section className="space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="font-display text-sm font-bold">Konten Tayang</h2>
          <span className={`font-mono-tabular text-xs ${theme.mutedText}`}>
            {publishedList.length} publikasi
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {publishedList.map((item) => {
            const active = item.id === inspected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectContent(item)}
                className={`min-h-[44px] px-3.5 py-2 shrink-0 max-w-[220px] text-left transition-colors cursor-pointer ${theme.buttonRadius} border ${
                  active
                    ? 'bg-[#241B20] text-[#FBF4EB] border-[#241B20]'
                    : 'bg-[#FFFDF9] text-[#241B20] border-[#241B20]/12'
                }`}
              >
                <p className="text-xs font-semibold truncate">{item.title}</p>
                <p className="text-[10.5px] opacity-80 truncate">
                  {item.scheduledDay}, {item.scheduledTime} WIB
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Metric Summary */}
      <motion.section
        key={inspected.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={theme.springTransition}
        className={`p-4 ${theme.cardRadius} ${theme.surfacePinkBg} ${theme.borderClass} ${theme.cardShadow}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className={`text-[11px] font-medium ${theme.mutedText}`}>
              Status · Tayang Optimal ({inspected.optimalScore}%)
            </p>
            <p className="text-sm font-bold leading-snug mt-0.5">{inspected.title}</p>
          </div>
          <div className="flex items-center gap-1 shrink-0 pt-0.5">
            {inspected.platforms.map((p) => (
              <PlatformGlyph key={p} platform={p} className="w-4 h-4" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          <div className={`p-3 ${theme.id === 'bento' ? 'rounded-xl' : 'rounded-2xl'} ${theme.surfaceBg} ${theme.borderClass}`}>
            <div className="flex items-center justify-between">
              <span className={`text-[11px] ${theme.mutedText}`}>Jangkauan</span>
              <Eye className="w-3.5 h-3.5 text-[#6E5A63]" />
            </div>
            <p className="font-mono-tabular text-xl font-bold mt-1">
              {m.reach.toLocaleString('id-ID')}
            </p>
          </div>
          <div className={`p-3 ${theme.id === 'bento' ? 'rounded-xl' : 'rounded-2xl'} ${theme.surfaceYellowBg} ${theme.borderClass}`}>
            <span className={`text-[11px] ${theme.mutedText}`}>Engagement Rate</span>
            <p className="font-mono-tabular text-xl font-bold mt-1">
              {m.engagementRate.toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5 mt-2.5 text-center">
          {[
            { icon: Heart, label: 'Suka', val: m.likes },
            { icon: MessageCircle, label: 'Komen', val: m.comments },
            { icon: Share2, label: 'Bagikan', val: m.shares },
            { icon: Bookmark, label: 'Simpan', val: m.saves },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`p-2 ${theme.id === 'bento' ? 'rounded-xl' : 'rounded-2xl'} bg-white/75 border border-[#241B20]/8`}
              >
                <Icon className="w-3.5 h-3.5 mx-auto text-[#5E4B53]" />
                <p className="font-mono-tabular text-xs font-bold mt-1">
                  {stat.val.toLocaleString('id-ID')}
                </p>
                <p className="text-[10px] text-[#6E5A63]">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* Animated Performance Trend Chart */}
      <section className={`p-4 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass} ${theme.cardShadow}`}>
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="font-display text-sm font-bold">Lonjakan 72 Jam</h3>
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-[#F4C3D1]/35">
            <button
              type="button"
              onClick={() => setChartTab('reach')}
              className={`min-h-[32px] px-2.5 text-[11px] font-semibold rounded-lg cursor-pointer ${
                chartTab === 'reach' ? 'bg-[#241B20] text-[#FBF4EB]' : theme.mutedText
              }`}
            >
              Jangkauan
            </button>
            <button
              type="button"
              onClick={() => setChartTab('engagement')}
              className={`min-h-[32px] px-2.5 text-[11px] font-semibold rounded-lg cursor-pointer ${
                chartTab === 'engagement' ? 'bg-[#241B20] text-[#FBF4EB]' : theme.mutedText
              }`}
            >
              Interaksi
            </button>
          </div>
        </div>

        <div className="h-32 flex items-end justify-between gap-2 pt-2">
          {hourlyPerformance.map((val, idx) => (
            <div key={labels[idx]} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <motion.div
                key={`${chartTab}-${inspected.id}-${idx}`}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: val / 100 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: 'bottom' }}
                className={`w-full h-full rounded-t-xl ${
                  val >= 85 ? 'bg-[#F09DBB]' : 'bg-[#F4C3D1]/70'
                }`}
              />
              <span className="font-mono-tabular text-[10px] text-[#5D4B53]">
                {labels[idx]}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onBoostMetrics(inspected.id)}
          className={`mt-3 w-full min-h-[42px] px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer ${theme.buttonRadius} ${theme.secondaryBtn}`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Perbarui Data Pemantauan</span>
        </button>
      </section>

      <button
        type="button"
        onClick={onGoToEvaluation}
        className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer transition-transform active:scale-[0.98] ${theme.buttonRadius} ${theme.primaryBtn}`}
      >
        <span>Evaluasi Hasil Publikasi</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
