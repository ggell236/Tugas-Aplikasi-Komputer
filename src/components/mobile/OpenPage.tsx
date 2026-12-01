import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CalendarCheck2, Sparkles, TrendingUp } from 'lucide-react';
import { ThemeConfig } from '../DesignThemeMeta';
import { ProntMark } from './ProntVisuals';

interface OpenPageProps {
  theme: ThemeConfig;
  onEnter: () => void;
}

export function OpenPage({ theme, onEnter }: OpenPageProps) {
  const isBento = theme.id === 'bento';
  const isTactile = theme.id === 'tactile';

  return (
    <div
      className={`h-full w-full flex flex-col justify-between p-6 overflow-y-auto no-scrollbar ${theme.canvasBg} ${theme.inkText}`}
    >
      {/* Top Brand Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between pt-2"
      >
        <div className="flex items-center gap-3">
          <ProntMark className="w-10 h-10 shrink-0" />
          <div>
            <p className="font-display text-lg font-bold tracking-tight leading-none">PRONT</p>
            <p className={`text-[11px] mt-0.5 ${theme.mutedText}`}>
              Public Relations Online
            </p>
          </div>
        </div>
        <span className={`text-[11px] font-medium ${theme.mutedText}`}>
          Alur Kehumasan
        </span>
      </motion.div>

      {/* Animated Geometric Hero Illustration */}
      <div className="my-auto py-5 flex flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`relative p-5 overflow-hidden ${theme.cardRadius} ${theme.borderClass} ${theme.cardShadow} ${
            isTactile ? 'bg-[#FBF8CE]' : isBento ? 'bg-[#FBF4EB]' : 'bg-[#FFFDF9]'
          }`}
        >
          {/* Floating animated workflow cards inside illustration */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${theme.mutedText}`}>
                Siklus Konten Terpadu
              </span>
              <span className="font-mono-tabular text-xs font-semibold text-[#241B20]">
                94% Optimal
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className={`p-3 ${isBento ? 'rounded-xl' : 'rounded-2xl'} bg-[#F4C3D1]/65 border border-[#241B20]/10`}
              >
                <Sparkles className="w-4 h-4 mb-2 text-[#241B20]" strokeWidth={1.8} />
                <p className="text-[11px] font-semibold leading-tight">Rencana</p>
                <p className="text-[10px] text-[#53424A] mt-0.5">Tujuan & Ide</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className={`p-3 ${isBento ? 'rounded-xl' : 'rounded-2xl'} bg-[#FBF8CE] border border-[#241B20]/10`}
              >
                <CalendarCheck2 className="w-4 h-4 mb-2 text-[#241B20]" strokeWidth={1.8} />
                <p className="text-[11px] font-semibold leading-tight">Jadwal</p>
                <p className="text-[10px] text-[#53424A] mt-0.5">Jam Puncak</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className={`p-3 ${isBento ? 'rounded-xl' : 'rounded-2xl'} bg-[#F09DBB]/80 border border-[#241B20]/10`}
              >
                <TrendingUp className="w-4 h-4 mb-2 text-[#241B20]" strokeWidth={1.8} />
                <p className="text-[11px] font-semibold leading-tight">Evaluasi</p>
                <p className="text-[10px] text-[#53424A] mt-0.5">Dampak Nyata</p>
              </motion.div>
            </div>

            {/* Animated progress wave bar */}
            <div className="pt-1">
              <div className="h-2 w-full rounded-full bg-[#241B20]/8 overflow-hidden">
                <motion.div
                  initial={{ x: '-65%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-4/5 rounded-full bg-[#F09DBB]"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] mt-1.5 text-[#624E57]">
                <span>Instagram · TikTok · YouTube</span>
                <span className="font-mono-tabular">01 — 06</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Headline & Copy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2.5"
        >
          <h1 className="font-display text-[26px] leading-[1.15] font-bold tracking-tight text-balance">
            Kelola Konten Humas Lebih Terarah &amp; Tepat Waktu.
          </h1>
          <p className={`text-[13.5px] leading-relaxed ${theme.mutedText}`}>
            Satu ruang kerja mobile untuk merancang tujuan komunikasi, membaca jam aktif audiens, menguji kelayakan jadwal, hingga mengevaluasi performa publikasi.
          </p>
        </motion.div>

        {/* Clean unboxed workflow overview */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className={`p-3.5 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass} flex items-center justify-between text-xs`}
        >
          <div>
            <p className="font-semibold">Alur 6 Tahap Optimal</p>
            <p className={`text-[11px] mt-0.5 ${theme.mutedText}`}>
              Rencana · Platform · Audiens · Jadwal · Pantau · Evaluasi
            </p>
          </div>
        </motion.div>
      </div>

      {/* Primary Action CTA */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
        className="pb-2 pt-2"
      >
        <button
          type="button"
          onClick={onEnter}
          className={`w-full min-h-[50px] px-5 py-3 flex items-center justify-center gap-2.5 text-sm transition-transform active:scale-[0.98] cursor-pointer ${theme.buttonRadius} ${theme.primaryBtn}`}
        >
          <span>Mulai Kelola Konten</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
