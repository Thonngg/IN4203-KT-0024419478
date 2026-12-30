import { Platform } from 'react-native';

export const colors = {
  bg: '#F1F7F4',
  surface: '#E6F0EC',
  card: '#FFFFFF',
  ink: '#132F29',
  inkSoft: '#2E4B44',
  mute: '#5C756E',
  brand: '#12604F', // xanh lá sen
  brandDark: '#0B4236',
  brandLight: '#1E826C',
  accent: '#D93D6E', // hồng hoa sen
  accentSoft: '#FCE8EE',
  soft: '#DCEDE6',
  gold: '#D9820B',
  goldSoft: '#FEF3DF',
  border: '#D6E4DE',
  white: '#FFFFFF',
  overlayDark: 'rgba(10, 32, 26, 0.72)',
};

// Mỗi khu vực một màu để nhận ra nhanh
export const areaColors: Record<string, string> = {
  'Cao Lãnh': '#12604F',
  'Sa Đéc': '#B83E6B',
  'Tháp Mười': '#9A6A0B',
  'Lấp Vò': '#2F62A8',
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 10, md: 14, card: 20, xl: 26, pill: 999 };

export const shadow = {
  card: Platform.select({
    ios: {
      shadowColor: '#0C2D25',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.09,
      shadowRadius: 16,
    },
    android: { elevation: 4 },
    default: {
      shadowColor: '#0C2D25',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 14,
    },
  }),
  soft: Platform.select({
    ios: {
      shadowColor: '#0C2D25',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
    },
    android: { elevation: 2 },
    default: {
      shadowColor: '#0C2D25',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
    },
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#0B4236',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.18,
      shadowRadius: 20,
    },
    android: { elevation: 8 },
    default: {
      shadowColor: '#0B4236',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.16,
      shadowRadius: 18,
    },
  }),
};
