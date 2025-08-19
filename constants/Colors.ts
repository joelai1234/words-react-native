const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
  // 新增單字卡應用程式顏色
  wordCard: {
    primary: {
      red: '#FF4444',
      blue: '#4A90E2',
      yellow: '#FFB800',
    },
    background: {
      white: '#FFFFFF',
      lightGray: '#F5F5F5',
      darkGray: '#333333',
    },
    text: {
      primary: '#000000',
      secondary: '#666666',
      white: '#FFFFFF',
    },
    border: {
      light: '#E0E0E0',
      medium: '#CCCCCC',
    },
    button: {
      primary: '#4A90E2',
      secondary: '#F0F0F0',
      pressed: 'rgba(0, 0, 0, 0.1)',
    },
  },
};
