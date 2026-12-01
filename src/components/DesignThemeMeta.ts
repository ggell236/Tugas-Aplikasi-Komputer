import { DesignTheme } from '../types/pront';

export interface ThemeConfig {
  id: DesignTheme;
  name: string;
  subtitle: string;
  character: string;
  canvasBg: string;
  surfaceBg: string;
  surfaceAltBg: string;
  surfaceYellowBg: string;
  surfacePinkBg: string;
  borderClass: string;
  cardRadius: string;
  buttonRadius: string;
  cardShadow: string;
  primaryBtn: string;
  secondaryBtn: string;
  accentText: string;
  mutedText: string;
  inkText: string;
  navBarClass: string;
  navIndicatorClass: string;
  headerClass: string;
  springTransition: { type: 'spring'; stiffness: number; damping: number; mass?: number };
}

export const DESIGN_THEMES: Record<DesignTheme, ThemeConfig> = {
  editorial: {
    id: 'editorial',
    name: 'Alternatif 1 · Soft Editorial',
    subtitle: 'Humanist, Hangat & Mengalir',
    character: 'Sudut organik luas, kontras tipografi lembut, ruang napas lapang dengan sapuan warm white & pastel pink.',
    canvasBg: 'bg-[#FBF4EB]',
    surfaceBg: 'bg-[#FFFDF9]',
    surfaceAltBg: 'bg-[#F7ECEF]',
    surfaceYellowBg: 'bg-[#FBF8CE]',
    surfacePinkBg: 'bg-[#F4C3D1]/45',
    borderClass: 'border border-[#EED9E0]',
    cardRadius: 'rounded-[28px]',
    buttonRadius: 'rounded-2xl',
    cardShadow: 'shadow-[0_10px_30px_-12px_rgba(128,69,92,0.12)]',
    primaryBtn: 'bg-[#F09DBB] hover:bg-[#E789AB] text-[#241B20] font-semibold',
    secondaryBtn: 'bg-[#FBF8CE] hover:bg-[#F5F0B5] text-[#241B20] font-medium border border-[#EAE2A8]',
    accentText: 'text-[#A63D67]',
    mutedText: 'text-[#6E5A63]',
    inkText: 'text-[#241B20]',
    navBarClass: 'bg-[#FFFDF9]/92 backdrop-blur-md border-t border-[#EED9E0]',
    navIndicatorClass: 'bg-[#F4C3D1]/55 text-[#241B20]',
    headerClass: 'bg-[#FBF4EB]/90 backdrop-blur-md border-b border-[#EED9E0]/70',
    springTransition: { type: 'spring', stiffness: 260, damping: 26 },
  },
  bento: {
    id: 'bento',
    name: 'Alternatif 2 · Crisp Bento Studio',
    subtitle: 'Terstruktur, Presisi & Minimalis',
    character: 'Grid geometris presisi, garis tepi tegas tanpa bayangan berat, kepadatan informasi efisien untuk tim humas cepat.',
    canvasBg: 'bg-[#FFFDF8]',
    surfaceBg: 'bg-[#FBF4EB]',
    surfaceAltBg: 'bg-[#FFFFFF]',
    surfaceYellowBg: 'bg-[#FBF8CE]',
    surfacePinkBg: 'bg-[#F4C3D1]/35',
    borderClass: 'border-[1.5px] border-[#241B20]/14',
    cardRadius: 'rounded-2xl',
    buttonRadius: 'rounded-xl',
    cardShadow: 'shadow-none',
    primaryBtn: 'bg-[#241B20] hover:bg-[#3A2B33] text-[#FBF4EB] font-semibold',
    secondaryBtn: 'bg-[#F4C3D1] hover:bg-[#F09DBB] text-[#241B20] font-semibold',
    accentText: 'text-[#8E2952]',
    mutedText: 'text-[#5A4B52]',
    inkText: 'text-[#1E161A]',
    navBarClass: 'bg-[#FFFDF8] border-t-[1.5px] border-[#241B20]/14',
    navIndicatorClass: 'bg-[#F09DBB] text-[#1E161A]',
    headerClass: 'bg-[#FFFDF8] border-b-[1.5px] border-[#241B20]/12',
    springTransition: { type: 'spring', stiffness: 360, damping: 32 },
  },
  tactile: {
    id: 'tactile',
    name: 'Alternatif 3 · Warm Tactile Clay',
    subtitle: 'Ekspresif, Ramah & Sentuhan Nyata',
    character: 'Permukaan bertingkat dengan efek tekan taktil lembut, aksen soft yellow dominan, dan animasi pegas responsif.',
    canvasBg: 'bg-[#FBF8CE]/55',
    surfaceBg: 'bg-[#FBF4EB]',
    surfaceAltBg: 'bg-[#FFFDF9]',
    surfaceYellowBg: 'bg-[#FBF8CE]',
    surfacePinkBg: 'bg-[#F4C3D1]/65',
    borderClass: 'border-2 border-[#241B20]/12',
    cardRadius: 'rounded-[30px]',
    buttonRadius: 'rounded-2xl',
    cardShadow: 'shadow-[0_4px_0_0_rgba(36,27,32,0.09)]',
    primaryBtn: 'bg-[#F09DBB] hover:bg-[#EB89AD] text-[#241B20] font-bold border-2 border-[#241B20]/15 shadow-[0_3px_0_0_rgba(36,27,32,0.14)] active:translate-y-[2px] active:shadow-none',
    secondaryBtn: 'bg-[#FFFDF9] hover:bg-[#FBF8CE] text-[#241B20] font-semibold border-2 border-[#241B20]/12 shadow-[0_3px_0_0_rgba(36,27,32,0.08)]',
    accentText: 'text-[#9B2F5B]',
    mutedText: 'text-[#624E57]',
    inkText: 'text-[#241B20]',
    navBarClass: 'bg-[#FBF4EB]/95 backdrop-blur-md border-t-2 border-[#241B20]/10',
    navIndicatorClass: 'bg-[#FBF8CE] border border-[#241B20]/15 text-[#241B20]',
    headerClass: 'bg-[#FBF4EB]/95 backdrop-blur-md border-b-2 border-[#241B20]/10',
    springTransition: { type: 'spring', stiffness: 300, damping: 20, mass: 0.9 },
  },
};
