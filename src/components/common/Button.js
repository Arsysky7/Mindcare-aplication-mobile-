import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

/**
 * Reusable Button Component
 * @param {object} props
 * @param {string} props.title - Button text
 * @param {function} props.onPress - On press handler
 * @param {string} props.variant - 'primary' | 'secondary' | 'outline' | 'text'
 * @param {string} props.size - 'small' | 'medium' | 'large'
 * @param {boolean} props.disabled - Disabled state
 * @param {boolean} props.loading - Loading state
 * @param {boolean} props.fullWidth - Full width button
 * @param {object} props.style - Custom styles
 */
export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  ...props
}) => {
  const getButtonStyle = () => {
    const variantStyle = variant === 'text' ? styles.textVariant : styles[variant];
    const baseStyle = [styles.button, variantStyle, styles[size]];

    if (fullWidth) baseStyle.push(styles.fullWidth);
    if (disabled) baseStyle.push(styles.disabled);
    if (style) baseStyle.push(style);

    return baseStyle;
  };

  const getTextStyle = () => {
    return [styles.text, styles[`text${variant.charAt(0).toUpperCase() + variant.slice(1)}`], styles[`text${size.charAt(0).toUpperCase() + size.slice(1)}`]];
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? COLORS.white : COLORS.primary}
          size="small"
        />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },

  // Variants
  primary: {
    backgroundColor: COLORS.primary,
  },
  secondary: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  textVariant: {
    backgroundColor: 'transparent',
  },

  // Sizes
  small: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minHeight: 36,
  },
  medium: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    minHeight: 48,
  },
  large: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    minHeight: 56,
  },

  // States
  disabled: {
    backgroundColor: COLORS.disabled,
    borderColor: COLORS.disabled,
    opacity: 0.5,
  },

  fullWidth: {
    width: '100%',
  },

  // Text Styles
  text: {
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    textAlign: 'center',
  },
  textPrimary: {
    color: COLORS.white,
  },
  textSecondary: {
    color: COLORS.textPrimary,
  },
  textOutline: {
    color: COLORS.primary,
  },
  textText: {
    color: COLORS.primary,
  },
  textSmall: {
    fontSize: TYPOGRAPHY.fontSize.sm,
  },
  textMedium: {
    fontSize: TYPOGRAPHY.fontSize.base,
  },
  textLarge: {
    fontSize: TYPOGRAPHY.fontSize.lg,
  },
});

export default Button;
