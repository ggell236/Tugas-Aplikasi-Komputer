import {
  AudienceHourlyActivity,
  ContentItem,
  FlowchartNodeId,
  MobileScreen,
  PlatformId,
  PlatformInfo,
} from '../types/pront';

export const GOALS_LIST = [
  'Brand Awareness & Citra Positif',
  'Edukasi Publik & Literasi',
  'Peluncuran Program / Layanan',
  'Engagement Komunitas',
  'Klarifikasi & Manajemen Krisis',
];

export const AUDIENCES_LIST = [
  'Gen Z & Mahasiswa (18–24 th)',
  'Profesional Muda (25–34 th)',
  'Media & Jurnalis Nasional',
  'Mitra Institusi & Pemangku Kepentingan',
  'Masyarakat Umum & Keluarga',
];

export const CONTENT_TYPES_LIST = [
  'Video Pendek Vertikal (Reels / Shorts)',
  'Carousel Infografis Edukatif',
  'Siaran Pers Visual',
  'Behind the Scenes Tim Humas',
  'Podcast Klip & Tanya Jawab',
];

export const DAYS_OF_WEEK = [
  { day: 'Senin', date: '2026-12-01', short: 'Sen', dateNum: '01' },
  { day: 'Selasa', date: '2026-12-02', short: 'Sel', dateNum: '02' },
  { day: 'Rabu', date: '2026-12-03', short: 'Rab', dateNum: '03' },
  { day: 'Kamis', date: '2026-12-04', short: 'Kam', dateNum: '04' },
  { day: 'Jumat', date: '2026-12-05', short: 'Jum', dateNum: '05' },
  { day: 'Sabtu', date: '2026-12-06', short: 'Sab', dateNum: '06' },
  { day: 'Minggu', date: '2026-12-07', short: 'Min', dateNum: '07' },
];

export const TIME_SLOTS = [
  '08:00',
  '10:00',
  '12:00',
  '15:00',
  '17:30',
  '19:00',
  '20:30',
  '22:00',
];

export const PLATFORMS_DATA: Record<PlatformId, PlatformInfo> = {
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    handle: '@humas.pront',
    bestFormats: ['Carousel Infografis', 'Reels 45 dtk', 'Story Interaktif'],
    peakWindow: '19:00 – 20:30 WIB',
    audienceShare: 46,
    description: 'Ideal untuk rilis visual resmi, infografis kebijakan, dan kedekatan komunitas.',
  },
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@pront.official',
    bestFormats: ['Video Vertikal Cepat', 'Storytelling Humas', 'Q&A Publik'],
    peakWindow: '17:30 – 20:30 WIB',
    audienceShare: 36,
    description: 'Menjangkau audiens muda secara organik dengan format singkat dan autentik.',
  },
  youtube: {
    id: 'youtube',
    name: 'YouTube',
    handle: 'PRONT Channel',
    bestFormats: ['YouTube Shorts', 'Rekap Konferensi Pers', 'Dokumenter Mini'],
    peakWindow: '12:00 & 19:00 WIB',
    audienceShare: 18,
    description: 'Tepat untuk arsip dokumentasi panjang, wawancara resmi, dan video edukasi mendalam.',
  },
};

export const AUDIENCE_ACTIVITY_BY_PLATFORM: Record<PlatformId, AudienceHourlyActivity[]> = {
  instagram: [
    { hour: '08:00', score: 48, label: 'Komuter Pagi' },
    { hour: '10:00', score: 42, label: 'Jam Kerja' },
    { hour: '12:00', score: 74, label: 'Istirahat Siang' },
    { hour: '15:00', score: 52, label: 'Sore Awal' },
    { hour: '17:30', score: 79, label: 'Pulang Aktivitas' },
    { hour: '19:00', score: 94, label: 'Puncak Utama' },
    { hour: '20:30', score: 89, label: 'Prime Time Malam' },
    { hour: '22:00', score: 44, label: 'Larut Malam' },
  ],
  tiktok: [
    { hour: '08:00', score: 38, label: 'Pagi' },
    { hour: '10:00', score: 35, label: 'Aktif Kuliah/Kerja' },
    { hour: '12:00', score: 69, label: 'Istirahat Siang' },
    { hour: '15:00', score: 58, label: 'Sore Santai' },
    { hour: '17:30', score: 86, label: 'Puncak Sore' },
    { hour: '19:00', score: 92, label: 'Puncak Utama' },
    { hour: '20:30', score: 96, label: 'Prime Time Maksimal' },
    { hour: '22:00', score: 72, label: 'Malam Aktif' },
  ],
  youtube: [
    { hour: '08:00', score: 32, label: 'Pagi' },
    { hour: '10:00', score: 45, label: 'Riset Pagi' },
    { hour: '12:00', score: 78, label: 'Makan Siang' },
    { hour: '15:00', score: 64, label: 'Sore' },
    { hour: '17:30', score: 76, label: 'Menjelang Malam' },
    { hour: '19:00', score: 91, label: 'Puncak Utama' },
    { hour: '20:30', score: 85, label: 'Menonton Santai' },
    { hour: '22:00', score: 59, label: 'Malam' },
  ],
};

export function evaluateScheduleOptimality(
  platforms: PlatformId[],
  day: string,
  time: string,
  existingItems: ContentItem[],
  currentItemId?: string
): {
  score: number;
  isOptimal: boolean;
  reason: string;
  suggestedDay: string;
  suggestedTime: string;
} {
  const activePlatforms = platforms.length > 0 ? platforms : (['instagram'] as PlatformId[]);
  const avgHourScore = Math.round(
    activePlatforms.reduce((acc, p) => {
      const found = AUDIENCE_ACTIVITY_BY_PLATFORM[p].find((slot) => slot.hour === time);
      return acc + (found ? found.score : 50);
    }, 0) / activePlatforms.length
  );

  // Day multiplier (Tue, Wed, Thu, Fri slightly stronger for PR/Humas)
  const dayBonusMap: Record<string, number> = {
    Senin: 0,
    Selasa: 4,
    Rabu: 5,
    Kamis: 4,
    Jumat: 2,
    Sabtu: -4,
    Minggu: -6,
  };
  const dayBonus = dayBonusMap[day] ?? 0;

  // Collision check
  const hasCollision = existingItems.some(
    (item) =>
      item.id !== currentItemId &&
      item.scheduledDay === day &&
      item.scheduledTime === time &&
      item.status !== 'draft'
  );

  const rawScore = Math.max(20, Math.min(99, avgHourScore + dayBonus - (hasCollision ? 25 : 0)));
  const isOptimal = rawScore >= 78 && !hasCollision;

  // Find best slot recommendation without collision
  let bestDay = 'Rabu';
  let bestTime = activePlatforms.includes('tiktok') && !activePlatforms.includes('youtube') ? '20:30' : '19:00';
  const candidateDays = ['Rabu', 'Selasa', 'Kamis', 'Jumat', 'Senin'];
  const candidateTimes = ['19:00', '20:30', '17:30', '12:00'];

  outer: for (const d of candidateDays) {
    for (const t of candidateTimes) {
      const busy = existingItems.some(
        (item) => item.id !== currentItemId && item.scheduledDay === d && item.scheduledTime === t
      );
      if (!busy) {
        bestDay = d;
        bestTime = t;
        break outer;
      }
    }
  }

  let reason = '';
  if (hasCollision) {
    reason = `Bentrok jadwal pada ${day} pukul ${time} WIB dengan konten humas lain. Disarankan geser ke ${bestDay} pukul ${bestTime} WIB.`;
  } else if (!isOptimal) {
    reason = `Aktivitas audiens pada ${day} pukul ${time} WIB masih rendah (${rawScore}%). Puncak audiens berada di sekitar ${bestDay} pukul ${bestTime} WIB.`;
  } else {
    reason = `Jadwal sangat optimal (${rawScore}%). Selaras dengan jam puncak audiens & bebas bentrok kalender.`;
  }

  return {
    score: rawScore,
    isOptimal,
    reason,
    suggestedDay: bestDay,
    suggestedTime: bestTime,
  };
}

export const INITIAL_CONTENTS: ContentItem[] = [
  {
    id: 'cnt-1',
    title: 'Kampanye Literasi Digital & Anti-Hoaks',
    goal: 'Edukasi Publik & Literasi',
    audience: 'Gen Z & Mahasiswa (18–24 th)',
    contentType: 'Carousel Infografis Edukatif',
    ideaSummary: '5 langkah verifikasi sumber informasi resmi sebelum membagikan ulang berita di media sosial.',
    platforms: ['instagram', 'tiktok'],
    scheduledDay: 'Selasa',
    scheduledDate: '2026-12-02',
    scheduledTime: '19:00',
    optimalScore: 95,
    isOptimal: true,
    optimizationNote: 'Jadwal sangat optimal (95%). Selaras dengan jam puncak audiens & bebas bentrok kalender.',
    suggestedDay: 'Selasa',
    suggestedTime: '19:00',
    status: 'published',
    metrics: {
      reach: 48200,
      impressions: 61400,
      engagementRate: 7.4,
      likes: 2890,
      comments: 312,
      shares: 645,
      saves: 810,
      avgWatchSeconds: 38,
    },
    evaluation: {
      goalAchievedPercent: 118,
      verdict: 'Melampaui Target',
      strengths: [
        'Format carousel 6 slide mencatat tingkat simpan (saves) 810 kali.',
        'Jam tayang 19:00 WIB memberi lonjakan interaksi di 45 menit pertama.',
      ],
      recommendations: [
        'Ubah poin ke-3 menjadi seri TikTok 30 detik minggu depan.',
        'Pertahankan CTA ajakan simpan di slide penutup.',
      ],
      nextBestTime: 'Kamis · 19:00 WIB',
    },
  },
  {
    id: 'cnt-2',
    title: 'Rilis Program Beasiswa Muda 2026',
    goal: 'Peluncuran Program / Layanan',
    audience: 'Gen Z & Mahasiswa (18–24 th)',
    contentType: 'Video Pendek Vertikal (Reels / Shorts)',
    ideaSummary: 'Panduan cepat syarat pendaftaran, linimasa seleksi, dan testimoni alumni penerima beasiswa.',
    platforms: ['instagram', 'tiktok', 'youtube'],
    scheduledDay: 'Senin',
    scheduledDate: '2026-12-01',
    scheduledTime: '10:00',
    optimalScore: 41,
    isOptimal: false,
    optimizationNote: 'Aktivitas audiens pada Senin pukul 10:00 WIB masih rendah (41%). Puncak audiens berada di sekitar Rabu pukul 19:00 WIB.',
    suggestedDay: 'Rabu',
    suggestedTime: '19:00',
    status: 'needs_fix',
  },
  {
    id: 'cnt-3',
    title: 'Laporan Transparansi & Keberlanjutan Q4',
    goal: 'Brand Awareness & Citra Positif',
    audience: 'Mitra Institusi & Pemangku Kepentingan',
    contentType: 'Siaran Pers Visual',
    ideaSummary: 'Ringkasan capaian program sosial dan efisiensi layanan publik selama kuartal keempat.',
    platforms: ['instagram', 'youtube'],
    scheduledDay: 'Kamis',
    scheduledDate: '2026-12-04',
    scheduledTime: '19:00',
    optimalScore: 93,
    isOptimal: true,
    optimizationNote: 'Jadwal sangat optimal (93%). Selaras dengan jam puncak audiens & bebas bentrok kalender.',
    suggestedDay: 'Kamis',
    suggestedTime: '19:00',
    status: 'scheduled',
  },
  {
    id: 'cnt-4',
    title: 'Di Balik Layar Tim Humas Saat Konferensi Pers',
    goal: 'Engagement Komunitas',
    audience: 'Profesional Muda (25–34 th)',
    contentType: 'Behind the Scenes Tim Humas',
    ideaSummary: 'Cerita persiapan ruang media, briefing narasumber, hingga koordinasi siaran langsung.',
    platforms: ['tiktok', 'instagram'],
    scheduledDay: 'Jumat',
    scheduledDate: '2026-12-05',
    scheduledTime: '20:30',
    optimalScore: 94,
    isOptimal: true,
    optimizationNote: 'Jadwal sangat optimal (94%). Prime time malam sangat kuat untuk format storytelling.',
    suggestedDay: 'Jumat',
    suggestedTime: '20:30',
    status: 'published',
    metrics: {
      reach: 34900,
      impressions: 42100,
      engagementRate: 8.2,
      likes: 2410,
      comments: 218,
      shares: 390,
      saves: 275,
      avgWatchSeconds: 44,
    },
  },
];

export interface FlowchartStepMeta {
  id: FlowchartNodeId;
  label: string;
  screen: MobileScreen;
  featureName: string;
  roleDesc: string;
  type: 'terminal' | 'io' | 'process' | 'decision';
}

export const FLOWCHART_STEPS: FlowchartStepMeta[] = [
  {
    id: 'mulai',
    label: 'Mulai',
    screen: 'open',
    featureName: 'Open Page',
    roleDesc: 'Halaman pembuka yang memperkenalkan PRONT dan memulai alur kerja humas.',
    type: 'terminal',
  },
  {
    id: 'tujuan',
    label: 'Menentukan Tujuan Konten',
    screen: 'planning',
    featureName: 'Content Planning',
    roleDesc: 'Menetapkan sasaran komunikasi (awareness, edukasi, peluncuran, krisis).',
    type: 'io',
  },
  {
    id: 'audiens',
    label: 'Mengidentifikasi Target Audiens',
    screen: 'planning',
    featureName: 'Content Planning',
    roleDesc: 'Menentukan segmen audiens utama agar gaya bahasa dan pesan tepat sasaran.',
    type: 'io',
  },
  {
    id: 'platform',
    label: 'Menentukan Platform Media Sosial',
    screen: 'platforms',
    featureName: 'Platform Management',
    roleDesc: 'Memilih saluran publikasi optimal antara Instagram, TikTok, dan YouTube.',
    type: 'process',
  },
  {
    id: 'ide_jenis',
    label: 'Menentukan Ide dan Jenis Konten',
    screen: 'planning',
    featureName: 'Content Planning',
    roleDesc: 'Merumuskan konsep kreatif dan format konten (Reels, Carousel, Siaran Pers).',
    type: 'process',
  },
  {
    id: 'waktu_aktif',
    label: 'Menganalisis Waktu Aktif Audiens',
    screen: 'audience',
    featureName: 'Audience Analysis',
    roleDesc: 'Membaca grafik jam aktif audiens per platform untuk menghindari jam sepi.',
    type: 'io',
  },
  {
    id: 'hari_jam',
    label: 'Menentukan Hari dan Jam Publikasi',
    screen: 'schedule',
    featureName: 'Smart Scheduling',
    roleDesc: 'Memilih hari dan slot waktu terbaik berdasarkan data puncak aktivitas audiens.',
    type: 'process',
  },
  {
    id: 'kalender',
    label: 'Menjadwalkan Konten dalam Kalender',
    screen: 'calendar',
    featureName: 'Content Calendar',
    roleDesc: 'Memasukkan konten ke kalender editorial mingguan untuk menjaga ritme tayang.',
    type: 'process',
  },
  {
    id: 'cek_optimal',
    label: 'Apakah Jadwal Sudah Optimal?',
    screen: 'schedule',
    featureName: 'Smart Scheduling Gate',
    roleDesc: 'Sistem mengecek keselarasan jam aktif & bentrok kalender (Iya / Tidak).',
    type: 'decision',
  },
  {
    id: 'perbaiki',
    label: 'Memperbaiki Jadwal Publikasi',
    screen: 'schedule',
    featureName: 'Smart Scheduling',
    roleDesc: 'Jika belum optimal, pengguna menyesuaikan hari/jam atau memakai rekomendasi otomatis.',
    type: 'process',
  },
  {
    id: 'publikasi',
    label: 'Publikasi Konten',
    screen: 'monitoring',
    featureName: 'Content Monitoring',
    roleDesc: 'Konten dengan jadwal optimal diterbitkan ke platform terpilih.',
    type: 'process',
  },
  {
    id: 'monitoring',
    label: 'Monitoring Performa Konten',
    screen: 'monitoring',
    featureName: 'Content Monitoring',
    roleDesc: 'Memantau jangkauan, engagement rate, interaksi, dan durasi tonton real-time.',
    type: 'process',
  },
  {
    id: 'evaluasi',
    label: 'Evaluasi Hasil Publikasi',
    screen: 'evaluation',
    featureName: 'Evaluation',
    roleDesc: 'Membandingkan hasil terhadap tujuan awal serta menyusun rekomendasi perbaikan.',
    type: 'process',
  },
  {
    id: 'selesai',
    label: 'Selesai',
    screen: 'home',
    featureName: 'Dashboard',
    roleDesc: 'Siklus selesai; wawasan evaluasi tersimpan sebagai acuan kampanye berikutnya.',
    type: 'terminal',
  },
];
