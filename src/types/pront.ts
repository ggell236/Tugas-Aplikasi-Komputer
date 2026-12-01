export type DesignTheme = 'editorial' | 'bento' | 'tactile';

export type MobileScreen =
  | 'open'
  | 'home'
  | 'planning'
  | 'platforms'
  | 'audience'
  | 'schedule'
  | 'calendar'
  | 'monitoring'
  | 'evaluation';

export type PlatformId = 'instagram' | 'tiktok' | 'youtube';

export type ContentStatus =
  | 'draft'
  | 'needs_fix'
  | 'scheduled'
  | 'published'
  | 'evaluated';

export type FlowchartNodeId =
  | 'mulai'
  | 'tujuan'
  | 'audiens'
  | 'platform'
  | 'ide_jenis'
  | 'waktu_aktif'
  | 'hari_jam'
  | 'kalender'
  | 'cek_optimal'
  | 'perbaiki'
  | 'publikasi'
  | 'monitoring'
  | 'evaluasi'
  | 'selesai';

export interface ContentMetrics {
  reach: number;
  impressions: number;
  engagementRate: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  avgWatchSeconds: number;
}

export interface ContentEvaluation {
  goalAchievedPercent: number;
  verdict: 'Melampaui Target' | 'Sesuai Target' | 'Perlu Penyesuaian';
  strengths: string[];
  recommendations: string[];
  nextBestTime: string;
}

export interface ContentItem {
  id: string;
  title: string;
  goal: string;
  audience: string;
  contentType: string;
  ideaSummary: string;
  platforms: PlatformId[];
  scheduledDay: string; // e.g., 'Senin'
  scheduledDate: string; // e.g., '2026-12-01'
  scheduledTime: string; // e.g., '19:00'
  optimalScore: number; // 0-100
  isOptimal: boolean;
  optimizationNote: string;
  suggestedDay: string;
  suggestedTime: string;
  status: ContentStatus;
  metrics?: ContentMetrics;
  evaluation?: ContentEvaluation;
}

export interface AudienceHourlyActivity {
  hour: string;
  score: number;
  label: string;
}

export interface PlatformInfo {
  id: PlatformId;
  name: string;
  handle: string;
  bestFormats: string[];
  peakWindow: string;
  audienceShare: number;
  description: string;
}
