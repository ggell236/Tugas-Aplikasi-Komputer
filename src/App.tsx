/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import {
  ContentItem,
  DesignTheme,
  MobileScreen,
  PlatformId,
} from './types/pront';
import {
  DAYS_OF_WEEK,
  INITIAL_CONTENTS,
  evaluateScheduleOptimality,
} from './data/prontData';
import { DESIGN_THEMES } from './components/DesignThemeMeta';
import { FlowchartExplorer } from './components/FlowchartExplorer';
import { MobileShell } from './components/mobile/MobileShell';
import { OpenPage } from './components/mobile/OpenPage';
import { HomePage } from './components/mobile/HomePage';
import { PlanningPage } from './components/mobile/PlanningPage';
import { PlatformPage } from './components/mobile/PlatformPage';
import { AudiencePage } from './components/mobile/AudiencePage';
import { ScheduleCalendarPage } from './components/mobile/ScheduleCalendarPage';
import { MonitoringPage } from './components/mobile/MonitoringPage';
import { EvaluationPage } from './components/mobile/EvaluationPage';

export default function App() {
  const [designTheme, setDesignTheme] = useState<DesignTheme>('editorial');
  const [screen, setScreen] = useState<MobileScreen>('open');
  const [contents, setContents] = useState<ContentItem[]>(INITIAL_CONTENTS);
  const [activeContentId, setActiveContentId] = useState<string>(INITIAL_CONTENTS[1].id);
  const [focusMobileOnly, setFocusMobileOnly] = useState<boolean>(false);

  const themeCfg = DESIGN_THEMES[designTheme];

  const activeContent = useMemo(() => {
    return contents.find((c) => c.id === activeContentId) ?? contents[0];
  }, [contents, activeContentId]);

  const updateContentItem = (id: string, patch: Partial<ContentItem>) => {
    setContents((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const merged = { ...item, ...patch };
        const evalResult = evaluateScheduleOptimality(
          merged.platforms,
          merged.scheduledDay,
          merged.scheduledTime,
          prev,
          merged.id
        );
        return {
          ...merged,
          optimalScore: evalResult.score,
          isOptimal: evalResult.isOptimal,
          optimizationNote: evalResult.reason,
          suggestedDay: evalResult.suggestedDay,
          suggestedTime: evalResult.suggestedTime,
        };
      })
    );
  };

  const handleStartNewContent = () => {
    setScreen('planning');
  };

  const handleCreateNewDraft = (draft: {
    title: string;
    goal: string;
    audience: string;
    contentType: string;
    ideaSummary: string;
  }) => {
    const newId = `cnt-${Date.now()}`;
    const defaultDay = 'Senin';
    const defaultDate = '2026-12-01';
    const defaultTime = '10:00';
    const defaultPlatforms: PlatformId[] = ['instagram', 'tiktok'];
    const evalResult = evaluateScheduleOptimality(
      defaultPlatforms,
      defaultDay,
      defaultTime,
      contents,
      newId
    );
    const created: ContentItem = {
      id: newId,
      title: draft.title,
      goal: draft.goal,
      audience: draft.audience,
      contentType: draft.contentType,
      ideaSummary: draft.ideaSummary,
      platforms: defaultPlatforms,
      scheduledDay: defaultDay,
      scheduledDate: defaultDate,
      scheduledTime: defaultTime,
      optimalScore: evalResult.score,
      isOptimal: evalResult.isOptimal,
      optimizationNote: evalResult.reason,
      suggestedDay: evalResult.suggestedDay,
      suggestedTime: evalResult.suggestedTime,
      status: evalResult.isOptimal ? 'scheduled' : 'needs_fix',
    };
    setContents((prev) => [created, ...prev]);
    setActiveContentId(newId);
  };

  const handleChangeSchedule = (day: string, date: string, time: string) => {
    setContents((prev) =>
      prev.map((item) => {
        if (item.id !== activeContent.id) return item;
        const evalResult = evaluateScheduleOptimality(
          item.platforms,
          day,
          time,
          prev,
          item.id
        );
        return {
          ...item,
          scheduledDay: day,
          scheduledDate: date,
          scheduledTime: time,
          optimalScore: evalResult.score,
          isOptimal: evalResult.isOptimal,
          optimizationNote: evalResult.reason,
          suggestedDay: evalResult.suggestedDay,
          suggestedTime: evalResult.suggestedTime,
          status:
            item.status === 'published' || item.status === 'evaluated'
              ? item.status
              : evalResult.isOptimal
              ? 'scheduled'
              : 'needs_fix',
        };
      })
    );
  };

  const handleApplyOptimalSuggestion = () => {
    const targetDayMeta =
      DAYS_OF_WEEK.find((d) => d.day === activeContent.suggestedDay) ?? DAYS_OF_WEEK[2];
    handleChangeSchedule(
      targetDayMeta.day,
      targetDayMeta.date,
      activeContent.suggestedTime
    );
  };

  const handleApplyPeakHourFromAudience = (peakTime: string) => {
    handleChangeSchedule(
      activeContent.scheduledDay,
      activeContent.scheduledDate,
      peakTime
    );
  };

  const handlePublishContent = () => {
    setContents((prev) =>
      prev.map((item) => {
        if (item.id !== activeContent.id) return item;
        return {
          ...item,
          status: 'published',
          metrics: item.metrics ?? {
            reach: 28600,
            impressions: 35900,
            engagementRate: 7.8,
            likes: 1740,
            comments: 196,
            shares: 412,
            saves: 520,
            avgWatchSeconds: 41,
          },
        };
      })
    );
    setScreen('monitoring');
  };

  const handleBoostMetrics = (id: string) => {
    setContents((prev) =>
      prev.map((item) => {
        if (item.id !== id || !item.metrics) return item;
        return {
          ...item,
          metrics: {
            ...item.metrics,
            reach: item.metrics.reach + 3240,
            impressions: item.metrics.impressions + 4120,
            engagementRate: Number((item.metrics.engagementRate + 0.3).toFixed(1)),
            likes: item.metrics.likes + 245,
            comments: item.metrics.comments + 28,
            shares: item.metrics.shares + 64,
            saves: item.metrics.saves + 91,
          },
        };
      })
    );
  };

  const handleAddRecommendation = (id: string, note: string) => {
    setContents((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const currentEval = item.evaluation ?? {
          goalAchievedPercent: item.optimalScore >= 85 ? 108 : 92,
          verdict:
            item.optimalScore >= 85 ? 'Melampaui Target' : 'Sesuai Target',
          strengths: [
            `Pesan inti selaras dengan tujuan "${item.goal}".`,
            `Penayangan pukul ${item.scheduledTime} WIB menjaga interaksi awal tetap tinggi.`,
          ],
          recommendations: [
            'Uji variasi visual 3 detik pertama untuk meningkatkan retensi.',
            'Replikasi jam tayang optimal ini pada kampanye mingguan berikutnya.',
          ],
          nextBestTime: `${item.suggestedDay} · ${item.suggestedTime} WIB`,
        };
        return {
          ...item,
          evaluation: {
            ...currentEval,
            recommendations: [...currentEval.recommendations, note],
          },
        };
      })
    );
  };

  const handleCompleteCycle = (id: string) => {
    setContents((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'evaluated' } : item))
    );
    setScreen('home');
  };

  const renderMobileScreen = () => {
    switch (screen) {
      case 'open':
        return <OpenPage theme={themeCfg} onEnter={() => setScreen('home')} />;
      case 'home':
        return (
          <HomePage
            theme={themeCfg}
            contents={contents}
            onStartNewContent={handleStartNewContent}
            onSelectContent={(item, target) => {
              setActiveContentId(item.id);
              setScreen(target);
            }}
            onNavigate={setScreen}
          />
        );
      case 'planning':
        return (
          <PlanningPage
            theme={themeCfg}
            activeContent={activeContent}
            onUpdateContent={(patch) => updateContentItem(activeContent.id, patch)}
            onCreateNewDraft={handleCreateNewDraft}
            onNext={() => setScreen('platforms')}
          />
        );
      case 'platforms':
        return (
          <PlatformPage
            theme={themeCfg}
            activeContent={activeContent}
            onUpdatePlatforms={(platforms) =>
              updateContentItem(activeContent.id, { platforms })
            }
            onNext={() => setScreen('audience')}
          />
        );
      case 'audience':
        return (
          <AudiencePage
            theme={themeCfg}
            activeContent={activeContent}
            onApplyPeakHour={handleApplyPeakHourFromAudience}
            onNext={() => setScreen('schedule')}
          />
        );
      case 'schedule':
      case 'calendar':
        return (
          <ScheduleCalendarPage
            theme={themeCfg}
            mode={screen === 'calendar' ? 'calendar' : 'schedule'}
            activeContent={activeContent}
            allContents={contents}
            onSwitchMode={(nextMode) => setScreen(nextMode)}
            onChangeSchedule={handleChangeSchedule}
            onApplyOptimalSuggestion={handleApplyOptimalSuggestion}
            onSaveToCalendar={() => setScreen('calendar')}
            onPublishContent={handlePublishContent}
            onSelectCalendarItem={(item) => {
              setActiveContentId(item.id);
              setScreen(
                item.status === 'published' || item.status === 'evaluated'
                  ? 'monitoring'
                  : 'schedule'
              );
            }}
          />
        );
      case 'monitoring':
        return (
          <MonitoringPage
            theme={themeCfg}
            contents={contents}
            activeContent={activeContent}
            onSelectContent={(item) => setActiveContentId(item.id)}
            onBoostMetrics={handleBoostMetrics}
            onGoToEvaluation={() => setScreen('evaluation')}
          />
        );
      case 'evaluation':
        return (
          <EvaluationPage
            theme={themeCfg}
            activeContent={activeContent}
            onAddRecommendation={handleAddRecommendation}
            onCompleteCycle={handleCompleteCycle}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF4EB] text-[#241B20] flex flex-col">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FBF4EB]/90 backdrop-blur-md border-b border-[#241B20]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setScreen('open');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#241B20] whitespace-nowrap shrink-0"
          >
            PRONT
          </a>

          <nav
            aria-label="Navigasi cepat pratinjau"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5D4B53]"
          >
            <button
              type="button"
              onClick={() => setScreen('open')}
              className="hover:text-[#241B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Page
            </button>
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="hover:text-[#241B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setScreen('planning')}
              className="hover:text-[#241B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Perencanaan
            </button>
            <button
              type="button"
              onClick={() => setScreen('schedule')}
              className="hover:text-[#241B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Penjadwalan
            </button>
            <button
              type="button"
              onClick={() => setScreen('evaluation')}
              className="hover:text-[#241B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Evaluasi
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setFocusMobileOnly((prev) => !prev)}
              className="min-h-[40px] px-4 py-2 text-xs font-semibold rounded-xl bg-[#241B20] text-[#FBF4EB] hover:bg-[#3A2B33] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
            >
              {focusMobileOnly ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Tampilkan Studio</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Fokus Layar 9:16</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Workspace */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {focusMobileOnly ? (
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(Object.keys(DESIGN_THEMES) as DesignTheme[]).map((tKey) => (
                <button
                  key={tKey}
                  type="button"
                  onClick={() => setDesignTheme(tKey)}
                  className={`min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                    designTheme === tKey
                      ? 'bg-[#F09DBB] border-[#241B20] text-[#241B20]'
                      : 'bg-[#FFFDF9] border-[#241B20]/15 text-[#5D4B53]'
                  }`}
                >
                  {DESIGN_THEMES[tKey].name}
                </button>
              ))}
            </div>
            <div className="w-full max-w-[390px]">
              <MobileShell
                theme={themeCfg}
                screen={screen}
                onNavigate={setScreen}
              >
                {renderMobileScreen()}
              </MobileShell>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive 9:16 Mobile Prototype Stage */}
            <div className="lg:col-span-5 lg:order-2 flex flex-col items-center lg:sticky lg:top-22">
              <div className="w-full max-w-[385px]">
                <MobileShell
                  theme={themeCfg}
                  screen={screen}
                  onNavigate={setScreen}
                >
                  {renderMobileScreen()}
                </MobileShell>
              </div>
              <p className="text-xs text-[#6E5A63] mt-3 text-center">
                Prototipe Interaktif Mobile 9:16 · {themeCfg.name}
              </p>
            </div>

            {/* Companion Studio: 3 Design Alternatives & Interactive Flowchart */}
            <div className="lg:col-span-7 lg:order-1">
              <FlowchartExplorer
                activeTheme={designTheme}
                onSelectTheme={setDesignTheme}
                activeScreen={screen}
                isScheduleOptimal={activeContent.isOptimal}
                onJumpToScreen={setScreen}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
