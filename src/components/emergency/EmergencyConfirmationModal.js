import React, { useEffect, useState } from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
} from 'react-native';
import {
    COLORS,
    SPACING,
    TYPOGRAPHY,
    BORDER_RADIUS,
    SHADOWS,
} from '../../constants/theme';

/**
 * Emergency Confirmation Modal
 * Prevents false alarms while maintaining quick access
 */
const EmergencyConfirmationModal = ({ visible, onConfirm, onCancel }) => {
    const [countdown, setCountdown] = useState(10);
    const fadeAnim = new Animated.Value(0);

    useEffect(() => {
        if (visible) {
            setCountdown(10);
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();

            // Disabled auto-confirm - user must manually confirm
            // const timer = setInterval(() => {
            //   setCountdown((prev) => {
            //     if (prev <= 1) {
            //       clearInterval(timer);
            //       onConfirm();
            //       return 0;
            //     }
            //     return prev - 1;
            //   });
            // }, 1000);

            // return () => clearInterval(timer);
        } else {
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    if (!visible) return null;

    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
            onRequestClose={onCancel}
        >
            <View style={styles.overlay}>
                <Animated.View style={[styles.modalContainer, { opacity: fadeAnim }]}>
                    <View style={styles.iconContainer}>
                        <Text style={styles.icon}>⚠️</Text>
                    </View>

                    <Text style={styles.title}>Emergency Confirmation</Text>

                    <Text style={styles.message}>
                        Apakah Anda memerlukan bantuan darurat?
                    </Text>

                    <Text style={styles.description}>
                        Sistem akan mengaktifkan protokol emergency response
                    </Text>

                    {countdown > 0 && (
                        <Text style={styles.countdown}>
                            Auto-confirm in {countdown}s
                        </Text>
                    )}

                    <TouchableOpacity
                        style={[styles.button, styles.confirmButton]}
                        onPress={onConfirm}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.confirmButtonText}>
                            Ya, Saya Butuh Bantuan
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.cancelButton]}
                        onPress={onCancel}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.cancelButtonText}>Tidak, Kembali</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: COLORS.overlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.lg,
    },
    modalContainer: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.xl,
        padding: SPACING.xl,
        width: '100%',
        maxWidth: 400,
        alignItems: 'center',
        ...SHADOWS.xl,
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#FFEBEE',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    icon: {
        fontSize: 32,
    },
    title: {
        fontSize: TYPOGRAPHY.fontSize['2xl'],
        fontWeight: TYPOGRAPHY.fontWeight.bold,
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
        textAlign: 'center',
    },
    message: {
        fontSize: TYPOGRAPHY.fontSize.lg,
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
        textAlign: 'center',
        lineHeight: TYPOGRAPHY.lineHeight.relaxed * TYPOGRAPHY.fontSize.lg,
    },
    description: {
        fontSize: TYPOGRAPHY.fontSize.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.lg,
        textAlign: 'center',
        lineHeight: TYPOGRAPHY.lineHeight.relaxed * TYPOGRAPHY.fontSize.sm,
    },
    countdown: {
        fontSize: TYPOGRAPHY.fontSize.sm,
        color: COLORS.error,
        fontWeight: TYPOGRAPHY.fontWeight.semiBold,
        marginBottom: SPACING.md,
    },
    button: {
        width: '100%',
        height: 50,
        borderRadius: BORDER_RADIUS.lg,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    confirmButton: {
        backgroundColor: '#E53935',
        ...SHADOWS.md,
    },
    confirmButtonText: {
        color: COLORS.white,
        fontSize: TYPOGRAPHY.fontSize.base,
        fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    },
    cancelButton: {
        backgroundColor: COLORS.background,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    cancelButtonText: {
        color: COLORS.textSecondary,
        fontSize: TYPOGRAPHY.fontSize.base,
        fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    },
});

export default EmergencyConfirmationModal;