import { createTheme } from '@mantine/core';

// Custom primary color array for BHive (warm amber orange)
const bhiveBrandColors: [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  ...string[]
] = [
    '#fff7ed', // 0
    '#ffedd5', // 1
    '#fed7aa', // 2
    '#fdbb74', // 3
    '#fb923c', // 4
    '#f97316', // 5
    '#ea580c', // 6 (Primary brand color)
    '#ca8a04', // 7
    '#a16207', // 8
    '#78350f', // 9
  ];

export const mantineTheme = createTheme({
  colors: {
    brand: bhiveBrandColors,
  },
  primaryColor: 'brand',
  primaryShade: 6,
  fontFamily: 'var(--font-family-sans)',
  headings: {
    fontFamily: 'var(--font-family-heading)',
    fontWeight: '700',
  },
  defaultRadius: 'md',
  components: {
    Button: {
      defaultProps: {
        radius: 'md',
      },
    },
    Card: {
      defaultProps: {
        radius: 'lg',
        withBorder: true,
      },
    },
  },
});

export const styledTheme = {
  colors: {
    primary: '#3525cd',
    primaryContainer: '#4f46e5',
    onPrimary: '#ffffff',
    secondary: '#006c4a',
    secondaryContainer: '#82f5c1',
    onSecondary: '#ffffff',
    tertiary: '#684000',
    tertiaryContainer: '#885500',
    onTertiary: '#ffffff',
    background: '#faf8ff',
    onBackground: '#131b2e',
    surface: '#faf8ff',
    surfaceBright: '#faf8ff',
    surfaceDim: '#d2d9f4',
    surfaceContainerLowest: '#ffffff',
    surfaceContainerLow: '#f2f3ff',
    surfaceContainer: '#eaedff',
    surfaceContainerHigh: '#e2e7ff',
    surfaceContainerHighest: '#dae2fd',
    onSurface: '#131b2e',
    onSurfaceVariant: '#464555',
    inverseSurface: '#283044',
    inverseOnSurface: '#eef0ff',
    outline: '#777587',
    outlineVariant: '#c7c4d8',
    error: '#ba1a1a',
    errorContainer: '#ffdad6',
    onError: '#ffffff',
    text: '#131b2e',
    textMuted: '#464555',
    border: '#c7c4d8',
    sidebarBg: '#eaedff',
    sidebarText: '#464555',
    sidebarActive: '#3525cd',
    sidebarActiveBg: '#dae2fd',
    accent: '#3525cd',
    success: '#006c4a',
    warning: '#684000',
    danger: '#ba1a1a',
  },
  transitions: {
    default: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    slow: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  shadows: {
    sm: '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)',
    md: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)',
    lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
    glass: '0 8px 32px 0 rgba(31, 38, 135, 0.04)',
  },
};

export const styledDarkTheme = {
  ...styledTheme,
  colors: {
    primary: '#8f85ff',
    primaryContainer: '#3525cd',
    onPrimary: '#ffffff',
    secondary: '#34d399',
    secondaryContainer: '#006c4a',
    onSecondary: '#ffffff',
    tertiary: '#fbbf24',
    tertiaryContainer: '#684000',
    onTertiary: '#ffffff',
    background: '#090d16',
    onBackground: '#f3f4f6',
    surface: '#0d1321',
    surfaceBright: '#182235',
    surfaceDim: '#090c15',
    surfaceContainerLowest: '#0d1321',
    surfaceContainerLow: '#151c2c',
    surfaceContainer: '#1c2538',
    surfaceContainerHigh: '#242f47',
    surfaceContainerHighest: '#2c3a56',
    onSurface: '#f3f4f6',
    onSurfaceVariant: '#9ca3af',
    inverseSurface: '#faf8ff',
    inverseOnSurface: '#131b2e',
    outline: '#9ca3af',
    outlineVariant: '#374151',
    error: '#f87171',
    errorContainer: '#7f1d1d',
    onError: '#ffffff',
    text: '#f3f4f6',
    textMuted: '#9ca3af',
    border: '#1f2937',
    sidebarBg: '#0d1321',
    sidebarText: '#9ca3af',
    sidebarActive: '#8f85ff',
    sidebarActiveBg: '#1c2538',
    accent: '#8f85ff',
    success: '#34d399',
    warning: '#fbbf24',
    danger: '#f87171',
  },
};

export type StyledThemeType = typeof styledTheme;

