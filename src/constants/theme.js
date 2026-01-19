/**
 * MindCare App Theme Constants
 * Modern, calming colors for mental health app
 */

export const COLORS = {
  // Primary Colors - Calming Blues & Purples
  primary: '#6366F1',      // Indigo - professional and calming
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',

  // Secondary Colors
  secondary: '#8B5CF6',    // Purple - creativity and calm
  secondaryLight: '#A78BFA',
  secondaryDark: '#7C3AED',

  // Accent Colors
  accent: '#10B981',       // Green - growth and positivity
  accentLight: '#34D399',

  // Mood Colors
  moodGreat: '#10B981',    // Green
  moodGood: '#3B82F6',     // Blue
  moodSad: '#8B5CF6',      // Purple
  moodAnxious: '#F59E0B',  // Amber
  moodTired: '#6B7280',    // Gray

  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  background: '#F9FAFB',   // Very light gray
  surface: '#FFFFFF',

  // Text Colors
  textPrimary: '#111827',  // Almost black
  textSecondary: '#6B7280', // Medium gray
  textTertiary: '#9CA3AF',  // Light gray
  textInverse: '#FFFFFF',

  // Status Colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // UI Elements
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  divider: '#E5E7EB',
  disabled: '#D1D5DB',

  // Overlays
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',

  // Gradients
  gradientStart: '#6366F1',
  gradientEnd: '#8B5CF6',
};

export const TYPOGRAPHY = {
  // Font Families
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },

  // Font Sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },

  // Font Weights
  fontWeight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },

  // Line Heights
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
  '4xl': 64,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
};

export const LAYOUT = {
  screenPadding: SPACING.md,
  containerMaxWidth: 480,
  bottomTabHeight: 60,
  headerHeight: 56,
};

export const ANIMATIONS = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    linear: 'linear',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

export default {
  COLORS,
  TYPOGRAPHY,
  SPACING,
  BORDER_RADIUS,
  SHADOWS,
  LAYOUT,
  ANIMATIONS,
};
