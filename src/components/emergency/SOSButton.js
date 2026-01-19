import React, { useState } from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    Vibration,
    View,
} from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import EmergencyConfirmationModal from './EmergencyConfirmationModal';

/**
 * SOS Floating Action Button
 * Displays on all screens except onboarding and login
 * Provides quick access to emergency support
 */
const SOSButton = ({ navigation }) => {
    const [showConfirmation, setShowConfirmation] = useState(false);

    const handlePress = () => {
        // Haptic feedback for tactile response
        Vibration.vibrate(50);
        setShowConfirmation(true);
    };

    const handleConfirm = () => {
        setShowConfirmation(false);
        // Navigate to crisis assessment
        navigation.navigate('CrisisAssessment');
    };

    const handleCancel = () => {
        setShowConfirmation(false);
    };

    return (
        <>
            <TouchableOpacity
                style={styles.sosButton}
                onPress={handlePress}
                activeOpacity={0.8}
            >
                <View style={styles.iconContainer}>
                    <Text style={styles.sosIcon}>⚠️</Text>
                </View>
                <Text style={styles.sosText}>SOS</Text>
            </TouchableOpacity>

            <EmergencyConfirmationModal
                visible={showConfirmation}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />
        </>
    );
};

const styles = StyleSheet.create({
    sosButton: {
        position: 'absolute',
        bottom: 100,
        right: 16,
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#E53935',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    iconContainer: {
        marginTop: -2,
    },
    sosIcon: {
        fontSize: 20,
    },
    sosText: {
        color: COLORS.white,
        fontSize: 9,
        fontWeight: TYPOGRAPHY.fontWeight.bold,
        marginTop: -2,
        letterSpacing: 0.5,
    },
});

export default SOSButton;
