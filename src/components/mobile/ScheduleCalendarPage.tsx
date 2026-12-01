import React from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Clock,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import { ContentItem } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';
import { DAYS_OF_WEEK, TIME_SLOTS } from '../../data/prontData';
import { PlatformGlyph } from './ProntVisuals';

interface ScheduleCalendarPageProps {
  theme: ThemeConfig;
  mode: 'schedule' | 'calendar';
  activeContent: ContentItem;
  allContents: ContentItem[];
  onSwitchMode: (mode: 'schedule' | 'calendar') => void;
  onChangeSchedule: (day: string, date: string, time: string) => void;
  onApplyOptimalSuggestion: () => void;
  onSaveToCalendar: () => void;
  onPublishContent: () => void;
  onSelectCalendarItem: (item: ContentItem) => void;
}

export function ScheduleCalendarPage({
  theme,
  mode,
  activeContent,
  allContents,
  onSwitchMode,
  onChangeSchedule,
  onApplyOptimalSuggestion,
  onSaveToCalendar,
  onPublishContent,
  onSelectCalendarItem,
}: ScheduleCalendarPageProps) {
  const isOptimal = activeContent.isOptimal;

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Sub-view Switcher: Smart Scheduling vs Content Calendar */}
      <div className={`p-1 grid grid-cols-2 gap-1 ${theme.buttonRadius} ${theme.surfaceBg} ${theme.borderClass}`}>
        <button
          type="button"
          onClick={() => onSwitchMode('schedule')}
          className={`min-h-[40px] flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${theme.buttonRadius} ${
            mode === 'schedule' ? 'bg-[#F09DBB] text-[#241B20]' : theme.mutedText
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Smart Scheduling</span>
        </button>
        <button
          type="button"
          onClick={() => onSwitchMode('calendar')}
          className={`min-h-[40px] flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${theme.buttonRadius} ${
            mode === 'calendar' ? 'bg-[#F09DBB] text-[#241B20]' : theme.mutedText
          }`}
        >
          <CalendarDays className="w-3.5 h-3.5" />
          <span>Content Calendar</span>
        </button>
      </div>

      {mode === 'schedule' ? (
        <>
          {/* Active Content Banner */}
          <section className={`p-3.5 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass}`}>
            <p className={`text-[11px] ${theme.mutedText}`}>
              Menentukan Hari &amp; Jam Publikasi
            </p>
            <p className="text-sm font-bold leading-snug mt-0.5 line-clamp-2">
              {activeContent.title}
            </p>
            <div className="flex items-center gap-2 mt-2 text-[11px] text-[#5B4951]">
              <span className="flex items-center gap-1">
                {activeContent.platforms.map((p) => (
                  <PlatformGlyph key={p} platform={p} className="w-3.5 h-3.5" />
                ))}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeContent.contentType}</span>
            </div>
          </section>

          {/* Day Selector (Horizontal Date Scroller) */}
          <section className="space-y-2">
            <p className="text-xs font-bold px-0.5">01. Pilih Hari Tayang</p>
            <div className="grid grid-cols-7 gap-1">
              {DAYS_OF_WEEK.map((d) => {
                const selected = activeContent.scheduledDay === d.day;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() =>
                      onChangeSchedule(d.day, d.date, activeContent.scheduledTime)
                    }
                    className={`min-h-[54px] py-1.5 flex flex-col items-center justify-center transition-colors cursor-pointer ${
                      theme.id === 'bento' ? 'rounded-xl' : 'rounded-2xl'
                    } border ${
                      selected
                        ? 'bg-[#241B20] text-[#FBF4EB] border-[#241B20]'
                        : 'bg-[#FFFDF9] text-[#241B20] border-[#241B20]/10 hover:bg-[#F4C3D1]/30'
                    }`}
                  >
                    <span className="text-[10px] opacity-80">{d.short}</span>
                    <span className="font-mono-tabular text-xs font-bold mt-0.5">
                      {d.dateNum}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Time Slot Selector */}
          <section className="space-y-2">
            <p className="text-xs font-bold px-0.5">02. Pilih Jam Publikasi (WIB)</p>
            <div className="grid grid-cols-4 gap-1.5">
              {TIME_SLOTS.map((time) => {
                const selected = activeContent.scheduledTime === time;
                const isPrime = time === '19:00' || time === '20:30' || time === '17:30';
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() =>
                      onChangeSchedule(
                        activeContent.scheduledDay,
                        activeContent.scheduledDate,
                        time
                      )
                    }
                    className={`min-h-[44px] px-2 py-1.5 font-mono-tabular text-xs font-semibold transition-colors cursor-pointer ${theme.buttonRadius} border ${
                      selected
                        ? 'bg-[#F09DBB] text-[#241B20] border-[#241B20]/30'
                        : isPrime
                        ? 'bg-[#FBF8CE] text-[#241B20] border-[#241B20]/12'
                        : 'bg-[#FFFDF9] text-[#5C4952] border-[#241B20]/10'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </section>

          {/* FLOWCHART DECISION GATE: "Apakah Jadwal Sudah Optimal?" */}
          <motion.section
            key={`${activeContent.scheduledDay}-${activeContent.scheduledTime}-${isOptimal}`}
            initial={{ opacity: 0.7, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={theme.springTransition}
            className={`p-4 space-y-3 ${theme.cardRadius} ${theme.borderClass} ${theme.cardShadow} ${
              isOptimal ? theme.surfacePinkBg : theme.surfaceYellowBg
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {isOptimal ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#241B20]" />
                ) : (
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#9B2F5B]" />
                )}
                <div>
                  <p className="text-xs font-bold">
                    Evaluasi Sistem: {isOptimal ? 'Iya, Jadwal Sudah Optimal' : 'Tidak, Jadwal Belum Optimal'}
                  </p>
                  <p className={`text-[11.5px] leading-relaxed mt-1 ${theme.mutedText}`}>
                    {activeContent.optimizationNote}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono-tabular text-lg font-bold leading-none">
                  {activeContent.optimalScore}%
                </p>
                <p className={`text-[10px] mt-0.5 ${theme.mutedText}`}>Skor</p>
              </div>
            </div>

            {/* Progress Gauge */}
            <div className="h-2 w-full rounded-full bg-[#241B20]/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${activeContent.optimalScore}%` }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`h-full rounded-full ${
                  isOptimal ? 'bg-[#241B20]' : 'bg-[#F09DBB]'
                }`}
              />
            </div>

            {!isOptimal ? (
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={onApplyOptimalSuggestion}
                  className={`w-full min-h-[46px] px-4 py-2.5 flex items-center justify-center gap-2 text-xs font-bold cursor-pointer transition-transform active:scale-[0.98] ${theme.buttonRadius} ${theme.primaryBtn}`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>
                    Perbaiki Jadwal → {activeContent.suggestedDay}, {activeContent.suggestedTime} WIB
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onSaveToCalendar}
                  className={`w-full min-h-[42px] px-3 py-2 text-xs font-semibold cursor-pointer ${theme.buttonRadius} ${theme.secondaryBtn}`}
                >
                  Simpan Sementara ke Kalender
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={onSaveToCalendar}
                  className={`min-h-[46px] px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer ${theme.buttonRadius} ${theme.secondaryBtn}`}
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Lihat Kalender</span>
                </button>
                <button
                  type="button"
                  onClick={onPublishContent}
                  className={`min-h-[46px] px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer transition-transform active:scale-[0.98] ${theme.buttonRadius} ${theme.primaryBtn}`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publikasi Konten</span>
                </button>
              </div>
            )}
          </motion.section>
        </>
      ) : (
        /* CONTENT CALENDAR VIEW */
        <div className="space-y-3">
          <section className={`p-3.5 ${theme.cardRadius} ${theme.surfaceYellowBg} ${theme.borderClass}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold">Kalender Editorial Mingguan</p>
                <p className={`text-[11px] mt-0.5 ${theme.mutedText}`}>
                  Desember 2026 · Ketuk slot untuk meninjau atau optimasi
                </p>
              </div>
              <Sparkles className="w-4 h-4 text-[#241B20]" />
            </div>
          </section>

          <div className="space-y-2.5">
            {DAYS_OF_WEEK.map((d) => {
              const itemsOnDay = allContents.filter((c) => c.scheduledDay === d.day);
              return (
                <div
                  key={d.day}
                  className={`p-3.5 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular text-xs font-bold px-2 py-0.5 rounded-lg bg-[#F4C3D1]/50">
                        {d.dateNum} Des
                      </span>
                      <span className="text-xs font-bold">{d.day}</span>
                    </div>
                    <span className={`font-mono-tabular text-[11px] ${theme.mutedText}`}>
                      {itemsOnDay.length} agenda
                    </span>
                  </div>

                  {itemsOnDay.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        onChangeSchedule(d.day, d.date, '19:00');
                        onSwitchMode('schedule');
                      }}
                      className={`w-full min-h-[42px] px-3 py-2 text-left text-[11.5px] border border-dashed border-[#241B20]/15 text-[#6E5A63] hover:bg-[#FBF8CE]/50 transition-colors cursor-pointer ${theme.buttonRadius}`}
                    >
                      Slot kosong · Ketuk untuk jadwalkan "{activeContent.title}" di sini
                    </button>
                  ) : (
                    <div className="space-y-2">
                      {itemsOnDay.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectCalendarItem(item)}
                          className={`w-full text-left p-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer ${theme.buttonRadius} border ${
                            item.status === 'needs_fix'
                              ? 'bg-[#FBF8CE] border-[#9B2F5B]/35'
                              : 'bg-[#FBF4EB] border-[#241B20]/10 hover:bg-[#F4C3D1]/25'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold truncate">{item.title}</p>
                            <div className="flex items-center gap-1.5 text-[10.5px] text-[#5E4B53] mt-0.5">
                              <span className="font-mono-tabular font-semibold">
                                {item.scheduledTime}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{item.contentType}</span>
                            </div>
                          </div>
                          <span
                            className={`font-mono-tabular text-[11px] font-bold shrink-0 ${
                              item.isOptimal ? 'text-[#241B20]' : 'text-[#9B2F5B]'
                            }`}
                          >
                            {item.optimalScore}%
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
