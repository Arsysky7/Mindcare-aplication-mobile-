import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Linking,
  Alert,
} from 'react-native';
import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  BORDER_RADIUS,
  SHADOWS,
} from '../../constants/theme';
import { useEmergencyStore } from '../../store/emergencyStore';

/**
 * Emergency Support Options Screen
 * Shows different support options based on crisis level
 */
const EmergencySupportScreen = ({ navigation, route }) => {
  const { crisisLevel = 'medium' } = route.params || {};
  const {
    crisisResources,
    emergencyContacts,
    notifyContact,
  } = useEmergencyStore();

  useEffect(() => {
    // Auto-notify emergency contact if crisis is high
    if (crisisLevel === 'high' && emergencyContacts.length > 0) {
      notifyContact(emergencyContacts[0].id);
    }
  }, [crisisLevel]);

  const handleCall = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleCallAmbulance = () => {
    Alert.alert(
      'Panggil Ambulans',
      'Apakah Anda yakin ingin memanggil ambulans?',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Ya, Panggil', onPress: () => handleCall('112') },
      ]
    );
  };

  const handleOpenMaps = (hospital) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      hospital.name + ' ' + hospital.address
    )}`;
    Linking.openURL(url);
  };

  const handleStartBreathing = () => {
    navigation.navigate('BreathingExercise');
  };

  const handleChatCounselor = () => {
    Alert.alert(
      'Chat Konselor',
      'Fitur chat dengan konselor akan segera tersedia',
      [{ text: 'OK' }]
    );
  };

  const handleQuickJournal = () => {
    navigation.navigate('AddJournal');
  };

  // High Crisis Level Layout
  if (crisisLevel === 'high') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
        >
          {/* Header */}
          <View style={styles.emergencyHeader}>
            <Text style={styles.emergencyIcon}>🚨</Text>
            <Text style={styles.emergencyTitle}>Bantuan Segera</Text>
            <Text style={styles.emergencySubtitle}>
              Kami mendeteksi Anda memerlukan bantuan segera
            </Text>
          </View>

          {/* Critical Actions */}
          <View style={styles.actionsContainer}>
            {/* Hotline */}
            {crisisResources.hotlines.map((hotline) => (
              <TouchableOpacity
                key={hotline.id}
                style={[styles.actionCard, styles.criticalAction]}
                onPress={() => handleCall(hotline.number)}
              >
                <Text style={styles.actionIcon}>📞</Text>
                <View style={styles.actionContent}>
                  <Text style={styles.actionTitle}>Hubungi Hotline Crisis</Text>
                  <Text style={styles.actionSubtitle}>
                    {hotline.number} - {hotline.description}
                  </Text>
                </View>
                <Text style={styles.actionArrow}>→</Text>
              </TouchableOpacity>
            ))}

            {/* Ambulance */}
            <TouchableOpacity
              style={[styles.actionCard, styles.criticalAction]}
              onPress={handleCallAmbulance}
            >
              <Text style={styles.actionIcon}>🚨</Text>
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>Panggil Ambulans</Text>
                <Text style={styles.actionSubtitle}>Bantuan medis darurat</Text>
              </View>
              <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>

            {/* Nearby Hospital */}
            {crisisResources.nearbyHospitals.map((hospital) => (
              <TouchableOpacity
                key={hospital.id}
                style={[styles.actionCard, styles.criticalAction]}
                onPress={() => handleOpenMaps(hospital)}
              >
                <Text style={styles.actionIcon}>📍</Text>
                <View style={styles.actionContent}>
                  <Text style={styles.actionTitle}>RS Terdekat dengan GPS</Text>
                  <Text style={styles.actionSubtitle}>
                    {hospital.name} - {hospital.distance}
                  </Text>
                </View>
                <Text style={styles.actionArrow}>→</Text>
              </TouchableOpacity>
            ))}

            {/* Chat Counselor */}
            <TouchableOpacity
              style={styles.actionCard}
              onPress={handleChatCounselor}
            >
              <Text style={styles.actionIcon}>💬</Text>
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>Chat dengan Konselor Now</Text>
                <Text style={styles.actionSubtitle}>Available 24/7</Text>
              </View>
              <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>
          </View>

          {/* Emergency Contact Status */}
          {emergencyContacts.map((contact) => (
            <View key={contact.id} style={styles.contactCard}>
              <Text style={styles.contactIcon}>👤</Text>
              <View style={styles.contactContent}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactStatus}>
                  {contact.notified ? 'Telah Dihubungi' : 'Menghubungi...'}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Medium/Low Crisis Level Layout
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header */}
        <View style={styles.supportHeader}>
          <Text style={styles.supportIcon}>🤗</Text>
          <Text style={styles.supportTitle}>Anda Tidak Sendirian</Text>
          <Text style={styles.supportSubtitle}>Kami siap membantu Anda</Text>
        </View>

        {/* Support Actions */}
        <View style={styles.actionsContainer}>
          {/* Chat Counselor */}
          <TouchableOpacity
            style={styles.actionCard}
            onPress={handleChatCounselor}
          >
            <Text style={styles.actionIcon}>💬</Text>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Chat dengan On-Call Counselor</Text>
              <Text style={styles.actionSubtitle}>Available Now</Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          {/* Breathing Exercise */}
          <TouchableOpacity
            style={styles.actionCard}
            onPress={handleStartBreathing}
          >
            <Text style={styles.actionIcon}>🫁</Text>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Latihan Pernapasan</Text>
              <Text style={styles.actionSubtitle}>5 menit guided breathing</Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          {/* Grounding Exercise */}
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>🧘</Text>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Grounding Exercise</Text>
              <Text style={styles.actionSubtitle}>Teknik 5-4-3-2-1</Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          {/* Hotline Support */}
          {crisisResources.hotlines.map((hotline) => (
            <TouchableOpacity
              key={hotline.id}
              style={styles.actionCard}
              onPress={() => handleCall(hotline.number)}
            >
              <Text style={styles.actionIcon}>📞</Text>
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>Hotline Support</Text>
                <Text style={styles.actionSubtitle}>
                  {hotline.number} - Jika perlu bicara dengan orang
                </Text>
              </View>
              <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>
          ))}

          {/* Quick Journal */}
          <TouchableOpacity
            style={styles.actionCard}
            onPress={handleQuickJournal}
          >
            <Text style={styles.actionIcon}>📝</Text>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Quick Journal</Text>
              <Text style={styles.actionSubtitle}>
                Tuliskan apa yang Anda rasakan
              </Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: SPACING['2xl'],
  },
  emergencyHeader: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.md,
    backgroundColor: '#FFEBEE',
    borderBottomWidth: 2,
    borderBottomColor: '#FFCDD2',
  },
  emergencyIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  emergencyTitle: {
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: '#C62828',
    marginBottom: SPACING.xs,
  },
  emergencySubtitle: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: '#D32F2F',
    textAlign: 'center',
  },
  supportHeader: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.md,
    backgroundColor: '#E8EAF6',
    borderBottomWidth: 2,
    borderBottomColor: '#C5CAE9',
  },
  supportIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  supportTitle: {
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  supportSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  actionsContainer: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  criticalAction: {
    borderWidth: 2,
    borderColor: '#FFCDD2',
    backgroundColor: '#FFEBEE',
  },
  actionIcon: {
    fontSize: 32,
    marginRight: SPACING.md,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs / 2,
  },
  actionSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
  },
  actionArrow: {
    fontSize: 20,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  contactIcon: {
    fontSize: 32,
    marginRight: SPACING.md,
  },
  contactContent: {
    flex: 1,
  },
  contactName: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs / 2,
  },
  contactStatus: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.success,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
});

export default EmergencySupportScreen;
