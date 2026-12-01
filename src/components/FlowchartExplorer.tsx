import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  GitBranch,
  Layers,
  Palette,
  Sparkles,
} from 'lucide-react';
import { DesignTheme, FlowchartNodeId, MobileScreen } from '../types/pront';
import { DESIGN_THEMES } from './DesignThemeMeta';
import { FLOWCHART_STEPS } from '../data/prontData';

interface FlowchartExplorerProps {
  activeTheme: DesignTheme;
  onSelectTheme: (theme: DesignTheme) => void;
  activeScreen: MobileScreen;
  isScheduleOptimal: boolean;
  onJumpToScreen: (screen: MobileScreen) => void;
}

const SCREEN_TO_NODES: Record<MobileScreen, FlowchartNodeId[]> = {
  open: ['mulai'],
  home: ['selesai'],
  planning: ['tujuan', 'audiens', 'ide_jenis'],
  platforms: ['platform'],
  audience: ['waktu_aktif'],
  schedule: ['hari_jam', 'cek_optimal', 'perbaiki'],
  calendar: ['kalender'],
  monitoring: ['publikasi', 'monitoring'],
  evaluation: ['evaluasi'],
};

export function FlowchartExplorer({
  activeTheme,
  onSelectTheme,
  activeScreen,
  isScheduleOptimal,
  onJumpToScreen,
}: FlowchartExplorerProps) {
  const [panelTab, setPanelTab] = useState<'flowchart' | 'architecture'>('flowchart');
  const activeNodes = SCREEN_TO_NODES[activeScreen] ?? [];

  const renderNodeButton = (nodeId: FlowchartNodeId) => {
    const step = FLOWCHART_STEPS.find((s) => s.id === nodeId);
    if (!step) return null;

    let isHighlighted = activeNodes.includes(nodeId);
    if (activeScreen === 'schedule' && nodeId === 'perbaiki' && isScheduleOptimal) {
      isHighlighted = false;
    }

    const shapeClass =
      step.type === 'terminal'
        ? 'rounded-full'
        : step.type === 'decision'
        ? 'rounded-2xl border-dashed'
        : step.type === 'io'
        ? 'rounded-xl -skew-x-3'
        : 'rounded-xl';

    const baseSurface =
      step.type === 'decision'
        ? isHighlighted
          ? 'bg-[#F09DBB] text-[#241B20] border-[#241B20]'
          : 'bg-[#F4C3D1]/55 text-[#241B20] border-[#9B2F5B]/35'
        : step.type === 'terminal'
        ? isHighlighted
          ? 'bg-[#241B20] text-[#FBF4EB] border-[#241B20]'
          : 'bg-[#FBF8CE] text-[#241B20] border-[#241B20]/20'
        : isHighlighted
        ? 'bg-[#F09DBB] text-[#241B20] border-[#241B20]'
        : 'bg-[#FFFDF9] text-[#241B20] border-[#241B20]/15 hover:bg-[#FBF8CE]/70';

    return (
      <button
        key={step.id}
        type="button"
        onClick={() => onJumpToScreen(step.screen)}
        className={`w-full min-h-[44px] px-3 py-2 text-left border transition-all cursor-pointer ${shapeClass} ${baseSurface}`}
      >
        <div className={step.type === 'io' ? 'skew-x-3' : ''}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold leading-snug">{step.label}</span>
            <span className="text-[10.5px] font-medium opacity-75 shrink-0">
              {step.featureName}
            </span>
          </div>
          {isHighlighted && (
            <p className="text-[11px] leading-snug mt-1 opacity-90">{step.roleDesc}</p>
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* 3 Design Alternatives Switcher */}
      <section className="p-5 rounded-3xl bg-[#FFFDF9] border border-[#241B20]/12 shadow-[0_8px_30px_-16px_rgba(36,27,32,0.12)]">
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#9B2F5B]" />
            <h2 className="font-display text-base font-bold">
              3 Alternatif Karakter Desain PRONT
            </h2>
          </div>
          <span className="text-xs text-[#6E5A63]">
            Fitur &amp; data tersinkronisasi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(Object.keys(DESIGN_THEMES) as DesignTheme[]).map((themeKey) => {
            const cfg = DESIGN_THEMES[themeKey];
            const selected = activeTheme === themeKey;
            return (
              <button
                key={themeKey}
                type="button"
                onClick={() => onSelectTheme(themeKey)}
                className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer border ${
                  selected
                    ? 'bg-[#F4C3D1]/45 border-[#241B20] shadow-sm'
                    : 'bg-[#FBF4EB]/70 border-[#241B20]/12 hover:bg-[#FBF8CE]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#241B20]">{cfg.name}</span>
                  <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full bg-[#F09DBB] border border-[#241B20]/15" />
                    <span className="w-3 h-3 rounded-full bg-[#FBF8CE] border border-[#241B20]/15" />
                    <span className="w-3 h-3 rounded-full bg-[#FBF4EB] border border-[#241B20]/15" />
                  </div>
                </div>
                <p className="text-[11px] font-semibold text-[#9B2F5B] mt-1">
                  {cfg.subtitle}
                </p>
                <p className="text-[11.5px] leading-relaxed text-[#5D4B53] mt-1.5">
                  {cfg.character}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Flowchart & Architecture Panel */}
      <section className="p-5 rounded-3xl bg-[#FFFDF9] border border-[#241B20]/12 shadow-[0_8px_30px_-16px_rgba(36,27,32,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-[#9B2F5B]" />
            <h2 className="font-display text-base font-bold">
              Peta Alur Kerja &amp; Struktur Aplikasi
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FBF4EB] border border-[#241B20]/10">
            <button
              type="button"
              onClick={() => setPanelTab('flowchart')}
              className={`min-h-[38px] px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                panelTab === 'flowchart'
                  ? 'bg-[#241B20] text-[#FBF4EB]'
                  : 'text-[#5D4B53] hover:text-[#241B20]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flowchart Interaktif</span>
            </button>
            <button
              type="button"
              onClick={() => setPanelTab('architecture')}
              className={`min-h-[38px] px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                panelTab === 'architecture'
                  ? 'bg-[#241B20] text-[#FBF4EB]'
                  : 'text-[#5D4B53] hover:text-[#241B20]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Struktur &amp; Relasi Fitur</span>
            </button>
          </div>
        </div>

        {panelTab === 'flowchart' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
          >
            {/* Left Branch: Perencanaan -> Penjadwalan */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold text-[#6E5A63] mb-1">
                Tahap 1 · Perencanaan hingga Kalender
              </p>
              {renderNodeButton('mulai')}
              <div className="flex justify-center">
                <ArrowDown className="w-3.5 h-3.5 text-[#8A757E]" />
              </div>
              {renderNodeButton('tujuan')}
              <div className="flex justify-center">
                <ArrowDown className="w-3.5 h-3.5 text-[#8A757E]" />
              </div>
              {renderNodeButton('audiens')}
              <div className="flex justify-center">
                <ArrowDown className="w-3.5 h-3.5 text-[#8A757E]" />
              </div>
              {renderNodeButton('platform')}
              <div className="flex justify-center">
                <ArrowDown className="w-3.5 h-3.5 text-[#8A757E]" />
              </div>
              {renderNodeButton('ide_jenis')}
              <div className="flex justify-center">
                <ArrowDown className="w-3.5 h-3.5 text-[#8A757E]" />
              </div>
              {renderNodeButton('waktu_aktif')}
              <div className="flex justify-center">
                <ArrowDown className="w-3.5 h-3.5 text-[#8A757E]" />
              </div>
              {renderNodeButton('hari_jam')}
              <div className="flex justify-center">
                <ArrowDown className="w-3.5 h-3.5 text-[#8A757E]" />
              </div>
              {renderNodeButton('kalender')}
            </div>

            {/* Right Branch: Evaluasi Optimal -> Publikasi -> Selesai */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold text-[#6E5A63] mb-1">
                Tahap 2 · Validasi Optimal hingga Evaluasi
              </p>
              {renderNodeButton('cek_optimal')}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="space-y-1.5 p-2.5 rounded-2xl bg-[#FBF8CE]/75 border border-[#241B20]/10">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#9B2F5B]">
                    <span>Cabang: Tidak</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                  {renderNodeButton('perbaiki')}
                  <p className="text-[10.5px] text-[#5D4B53] leading-snug">
                    Kembali ke penentuan hari &amp; jam publikasi sampai skor optimal tercapai.
                  </p>
                </div>

                <div className="space-y-1.5 p-2.5 rounded-2xl bg-[#F4C3D1]/35 border border-[#241B20]/10">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#241B20]">
                    <span>Cabang: Iya</span>
                    <ArrowDown className="w-3 h-3" />
                  </div>
                  {renderNodeButton('publikasi')}
                  <div className="flex justify-center">
                    <ArrowDown className="w-3 h-3 text-[#8A757E]" />
                  </div>
                  {renderNodeButton('monitoring')}
                  <div className="flex justify-center">
                    <ArrowDown className="w-3 h-3 text-[#8A757E]" />
                  </div>
                  {renderNodeButton('evaluasi')}
                  <div className="flex justify-center">
                    <ArrowDown className="w-3 h-3 text-[#8A757E]" />
                  </div>
                  {renderNodeButton('selesai')}
                </div>
              </div>

              <p className="text-[11.5px] text-[#6E5A63] leading-relaxed pt-2">
                Ketuk simpul mana pun pada diagram di atas untuk langsung mencoba halaman aktivitas terkait di layar ponsel 9:16.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4 text-xs leading-relaxed text-[#3D2E35]"
          >
            <div className="p-3.5 rounded-2xl bg-[#FBF4EB] border border-[#241B20]/10">
              <h3 className="font-display text-sm font-bold text-[#241B20]">
                1. Struktur Halaman (9:16 Mobile)
              </h3>
              <p className="mt-1.5">
                <strong>Open Page:</strong> Halaman pembuka dengan identitas PRONT dan tombol masuk.{' '}
                <strong>Homepage (Dashboard):</strong> Ringkasan jangkauan, peringatan jadwal belum optimal, dan daftar konten aktif.{' '}
                <strong>Halaman Aktivitas:</strong> Terdiri dari <em>Content Planning</em>, <em>Platform Management</em>, <em>Audience Analysis</em>, <em>Smart Scheduling</em>, <em>Content Calendar</em>, <em>Content Monitoring</em>, dan <em>Evaluation</em>.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FBF8CE]/75 border border-[#241B20]/10">
              <h3 className="font-display text-sm font-bold text-[#241B20]">
                2. Fungsi Utama Setiap Fitur
              </h3>
              <ul className="mt-1.5 space-y-1">
                <li>
                  <strong>Content Planning &amp; Platform Management:</strong> Menetapkan tujuan, segmen audiens, jenis konten, serta saluran Instagram, TikTok, atau YouTube.
                </li>
                <li>
                  <strong>Audience Analysis &amp; Smart Scheduling:</strong> Membaca jam puncak aktif audiens lalu menguji apakah slot hari &amp; jam publikasi sudah optimal.
                </li>
                <li>
                  <strong>Content Calendar, Monitoring &amp; Evaluation:</strong> Mengelola antrean tayang, memantau metrik interaksi 72 jam, dan menyusun rekomendasi perbaikan siklus berikutnya.
                </li>
              </ul>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F4C3D1]/35 border border-[#241B20]/10">
              <h3 className="font-display text-sm font-bold text-[#241B20]">
                3. Hubungan Antarfitur Sesuai Flowchart
              </h3>
              <p className="mt-1.5">
                Tujuan dan target audiens di <em>Content Planning</em> menentukan pilihan saluran pada <em>Platform Management</em>, yang selanjutnya menjadi filter data pada <em>Audience Analysis</em>. Hasil jam puncak audiens dipakai oleh <em>Smart Scheduling</em> dan <em>Content Calendar</em> untuk menjalankan validasi <em>"Apakah Jadwal Sudah Optimal?"</em>. Jika <strong>Tidak</strong>, pengguna diarahkan ke loop perbaikan jadwal; jika <strong>Iya</strong>, konten diterbitkan dan diteruskan otomatis ke <em>Content Monitoring</em> serta <em>Evaluation</em>.
              </p>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
}
