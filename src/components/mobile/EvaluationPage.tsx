import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { ContentItem } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';

interface EvaluationPageProps {
  theme: ThemeConfig;
  activeContent: ContentItem;
  onAddRecommendation: (id: string, note: string) => void;
  onCompleteCycle: (id: string) => void;
}

export function EvaluationPage({
  theme,
  activeContent,
  onAddRecommendation,
  onCompleteCycle,
}: EvaluationPageProps) {
  const [customNote, setCustomNote] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const evalData = activeContent.evaluation ?? {
    goalAchievedPercent: activeContent.optimalScore >= 85 ? 108 : 92,
    verdict: (activeContent.optimalScore >= 85
      ? 'Melampaui Target'
      : 'Sesuai Target') as 'Melampaui Target' | 'Sesuai Target',
    strengths: [
      `Pesan inti selaras dengan tujuan "${activeContent.goal}".`,
      `Penayangan pukul ${activeContent.scheduledTime} WIB menjaga interaksi awal tetap tinggi.`,
    ],
    recommendations: [
      'Uji variasi visual 3 detik pertama untuk meningkatkan retensi.',
      'Replikasi jam tayang optimal ini pada kampanye mingguan berikutnya.',
    ],
    nextBestTime: `${activeContent.suggestedDay} · ${activeContent.suggestedTime} WIB`,
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customNote.trim()) return;
    onAddRecommendation(activeContent.id, customNote.trim());
    setCustomNote('');
  };

  const handleFinish = () => {
    setSavedNotice(true);
    setTimeout(() => {
      onCompleteCycle(activeContent.id);
    }, 550);
  };

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Evaluation Score Outcome */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={theme.springTransition}
        className={`p-4 ${theme.cardRadius} ${theme.surfacePinkBg} ${theme.borderClass} ${theme.cardShadow}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className={`text-[11px] font-medium ${theme.mutedText}`}>
              Evaluasi Tujuan · {activeContent.goal}
            </p>
            <h2 className="font-display text-lg font-bold leading-snug mt-0.5">
              {evalData.verdict}
            </h2>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-[#FBF8CE] flex items-center justify-center shrink-0 border border-[#241B20]/10">
            <Award className="w-5 h-5 text-[#241B20]" />
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-[#241B20]/10 flex items-center justify-between">
          <span className="text-xs font-medium">Ketercapaian Target Humas</span>
          <span className="font-mono-tabular text-lg font-bold">
            {evalData.goalAchievedPercent}%
          </span>
        </div>
      </motion.section>

      {/* Strengths */}
      <section className={`p-4 space-y-2.5 ${theme.cardRadius} ${theme.surfaceBg} ${theme.borderClass}`}>
        <p className="text-xs font-bold flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-[#241B20]" />
          <span>Temuan Keberhasilan</span>
        </p>
        <ul className="space-y-2">
          {evalData.strengths.map((str, i) => (
            <li key={i} className={`text-xs leading-relaxed ${theme.mutedText}`}>
              • {str}
            </li>
          ))}
        </ul>
      </section>

      {/* Recommendations */}
      <section className={`p-4 space-y-3 ${theme.cardRadius} ${theme.surfaceYellowBg} ${theme.borderClass}`}>
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#241B20]" />
            <span>Rekomendasi Perbaikan</span>
          </p>
          <span className="font-mono-tabular text-[11px] font-semibold">
            Next: {evalData.nextBestTime}
          </span>
        </div>

        <ul className="space-y-2">
          {evalData.recommendations.map((rec, i) => (
            <li key={i} className="text-xs leading-relaxed text-[#241B20]">
              {i + 1}. {rec}
            </li>
          ))}
        </ul>

        <form onSubmit={handleAddNote} className="flex gap-1.5 pt-1">
          <input
            type="text"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder="Tambah catatan evaluasi tim..."
            className={`flex-1 min-h-[42px] px-3 text-xs bg-white/85 text-[#241B20] placeholder:text-[#7D6A73] focus:outline-none focus:ring-2 focus:ring-[#F09DBB] ${theme.buttonRadius} border border-[#241B20]/12`}
          />
          <button
            type="submit"
            aria-label="Tambah Rekomendasi"
            className={`min-h-[42px] min-w-[44px] flex items-center justify-center cursor-pointer ${theme.buttonRadius} ${theme.primaryBtn}`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </form>
      </section>

      {/* Complete Cycle CTA (Flowchart: SELESAI) */}
      <button
        type="button"
        onClick={handleFinish}
        className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-center gap-2 text-sm cursor-pointer transition-transform active:scale-[0.98] ${theme.buttonRadius} ${theme.primaryBtn}`}
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>
          {savedNotice ? 'Evaluasi Tersimpan · Siklus Selesai' : 'Selesaikan Siklus & Simpan Evaluasi'}
        </span>
      </button>
    </div>
  );
}
