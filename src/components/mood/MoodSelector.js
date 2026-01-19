import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { MOODS } from '../../constants/data';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../../constants/theme';

/**
 * Mood Selector Component
 * Displays mood options with emojis
 * @param {object} props
 * @param {string} props.selectedMood - Currently selected mood ID
 * @param {function} props.onSelectMood - Callback when mood is selected
 * @param {string} props.size - 'small' | 'medium' | 'large'
 */
export const MoodSelector = ({ selectedMood, onSelectMood, size = 'medium' }) => {
    return (
        <View style={styles.container}>
            {MOODS.map((mood) => (
                <MoodItem
                    key={mood.id}
                    mood={mood}
                    isSelected={selectedMood === mood.id}
                    onPress={() => onSelectMood(mood.id)}
                    size={size}
                />
            ))}
        </View>
    );
};

/**
 * Individual Mood Item Component
 */
const MoodItem = ({ mood, isSelected, onPress, size }) => {
    const scaleAnim = React.useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 1.2,
            useNativeDriver: true,
            friction: 3,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            friction: 3,
        }).start();
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return { emoji: 32, container: 60 };
            case 'large':
                return { emoji: 56, container: 90 };
            default: // medium
                return { emoji: 48, container: 75 };
        }
    };

    const sizeStyles = getSizeStyles();

    return (
        <TouchableOpacity
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={0.8}
            style={styles.moodItemContainer}
        >
            <Animated.View
                style={[
                    styles.moodCircle,
                    {
                        width: sizeStyles.container,
                        height: sizeStyles.container,
                        backgroundColor: isSelected ? `${mood.color}20` : COLORS.background,
                        borderColor: isSelected ? mood.color : COLORS.border,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                <Text style={[styles.moodEmoji, { fontSize: sizeStyles.emoji }]}>
                    {mood.emoji}
                </Text>
            </Animated.View>
            <Text
                style={[
                    styles.moodLabel,
                    isSelected && styles.moodLabelSelected,
                    { color: isSelected ? mood.color : COLORS.textSecondary },
                ]}
            >
                {mood.label}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        marginVertical: SPACING.md,
    },
    moodItemContainer: {
        alignItems: 'center',
        marginHorizontal: SPACING.xs,
        marginBottom: SPACING.md,
    },
    moodCircle: {
        borderRadius: BORDER_RADIUS.full,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    moodEmoji: {
        textAlign: 'center',
    },
    moodLabel: {
        fontSize: TYPOGRAPHY.fontSize.xs,
        fontWeight: TYPOGRAPHY.fontWeight.medium,
    },
    moodLabelSelected: {
        fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    },
});

export default MoodSelector;
