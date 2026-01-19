import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

/**
 * Reusable Card Component
 * @param {object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {function} props.onPress - On press handler (makes card touchable)
 * @param {object} props.style - Custom styles
 * @param {boolean} props.elevated - Show shadow
 */
export const Card = ({ children, onPress, style, elevated = true, ...props }) => {
  const cardStyles = [
    styles.card,
    elevated && SHADOWS.md,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyles}
        onPress={onPress}
        activeOpacity={0.7}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyles} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
});

export default Card;
