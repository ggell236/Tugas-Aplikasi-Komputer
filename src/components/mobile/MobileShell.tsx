import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  CalendarClock,
  ChevronLeft,
  ClipboardCheck,
  Home,
  PenTool,
  RotateCcw,
} from 'lucide-react';
import { MobileScreen } from '../../types/pront';
import { ThemeConfig } from '../DesignThemeMeta';
import { ProntMark } from './ProntVisuals';

interface MobileShellProps {
  theme: ThemeConfig;
  screen: MobileScreen;
  onNavigate: (screen: MobileScreen) => void;
  children: React.ReactNode;
}

const SCREEN_TITLES: Record<MobileScreen, string> = {
  open: 'PRONT',
  home: 'Dashboard Humas',
  planning: 'Content Planning',
  platforms: 'Platform Management',
  audience: 'Audience Analysis',
  schedule: 'Smart Scheduling',
  calendar: 'Content Calendar',
  monitoring: 'Content Monitoring',
  evaluation: 'Evaluation',
};

const BACK_TARGET: Partial<Record<MobileScreen, MobileScreen>> = {
  planning: 'home',
  platforms: 'planning',
  audience: 'platforms',
  schedule: 'audience',
  calendar: 'schedule',
  monitoring: 'calendar',
  evaluation: 'monitoring',
};

export function MobileShell({
  theme,
  screen,
  onNavigate,
  children,
}: MobileShellProps) {
  const isOpenPage = screen === 'open';
  const backTarget = BACK_TARGET[screen];

  const navItems: Array<{
    id: MobileScreen;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    matchScreens: MobileScreen[];
  }> = [
    { id: 'home', label: 'Beranda', icon: Home, matchScreens: ['home'] },
    {
      id: 'planning',
      label: 'Rencana',
      icon: PenTool,
      matchScreens: ['planning', 'platforms', 'audience'],
    },
    {
      id: 'schedule',
      label: 'Jadwal',
      icon: CalendarClock,
      matchScreens: ['schedule', 'calendar'],
    },
    {
      id: 'monitoring',
      label: 'Pantau',
      icon: BarChart3,
      matchScreens: ['monitoring'],
    },
    {
      id: 'evaluation',
      label: 'Evaluasi',
      icon: ClipboardCheck,
      matchScreens: ['evaluation'],
    },
  ];

  return (
    <div
      className={`relative w-full aspect-[9/16] max-h-[820px] flex flex-col overflow-hidden select-none ${theme.canvasBg} ${theme.inkText} ${
        theme.id === 'bento'
          ? 'rounded-[32px] border-[2px] border-[#241B20]/20'
          : 'rounded-[40px] border-[6px] border-[#241B20]'
      } shadow-[0_28px_70px_-18px_rgba(36,27,32,0.28)]`}
    >
      {/* Top App Bar (Hidden on Open Page for immersive splash) */}
      {!isOpenPage && (
        <header
          className={`h-[52px] px-3 flex items-center justify-between shrink-0 z-20 ${theme.headerClass}`}
        >
          <div className="w-11 flex items-center justify-start">
            {backTarget ? (
              <button
                type="button"
                onClick={() => onNavigate(backTarget)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#241B20]/5 transition-colors cursor-pointer"
                aria-label="Kembali ke tahap sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('open')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#241B20]/5 transition-colors cursor-pointer"
                aria-label="Lihat halaman pembuka"
              >
                <ProntMark className="w-7 h-7" />
              </button>
            )}
          </div>

          <h1 className="font-display text-sm font-bold tracking-tight truncate px-2">
            {SCREEN_TITLES[screen]}
          </h1>

          <div className="w-11 flex items-center justify-end">
            <button
              type="button"
              onClick={() => onNavigate('open')}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#241B20]/5 transition-colors cursor-pointer"
              aria-label="Putar ulang Open Page"
              title="Kembali ke Open Page"
            >
              <RotateCcw className="w-4 h-4 text-[#5D4B53]" />
            </button>
          </div>
        </header>
      )}

      {/* Scrollable Screen Viewport */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${theme.id}-${screen}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Fixed Bottom Navigation Bar (5 Ergonomic Thumb Destinations) */}
      {!isOpenPage && (
        <nav
          aria-label="Navigasi utama aplikasi PRONT"
          className={`h-[62px] px-2 grid grid-cols-5 items-center shrink-0 z-20 ${theme.navBarClass}`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.matchScreens.includes(screen);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="relative min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-transform active:scale-95 cursor-pointer"
              >
                {isActive && (
                  <motion.span
                    layoutId={`nav-active-${theme.id}`}
                    transition={theme.springTransition}
                    className={`absolute inset-x-1 inset-y-1 rounded-xl -z-10 ${theme.navIndicatorClass}`}
                  />
                )}
                <Icon
                  className={`w-[18px] h-[18px] ${
                    isActive ? 'text-[#241B20]' : 'text-[#6E5A63]'
                  }`}
                />
                <span
                  className={`text-[10px] leading-none tracking-tight whitespace-nowrap ${
                    isActive ? 'font-bold text-[#241B20]' : 'font-medium text-[#6E5A63]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
