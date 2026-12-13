/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    modalBackground: '#FAFAFC',
    textSecondary: '#60646C',
    moneyOwed: '#aa4b00',
    moneyReceivable: '#167344',
    chartBar: '#2a78d6',
    error: '#a3263f',
    errorBackground: '#fff0f2',
    errorBorder: '#edbdc5',
  },
  dark: {
    text: '#F4F7FB',
    background: '#11151C',
    backgroundElement: '#1B212B',
    backgroundSelected: '#29313D',
    modalBackground: '#242C38',
    textSecondary: '#AEB7C4',
    moneyOwed: '#ffb466',
    moneyReceivable: '#78dba3',
    chartBar: '#3987e5',
    error: '#ffb3c1',
    errorBackground: '#351d25',
    errorBorder: '#80404f',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
