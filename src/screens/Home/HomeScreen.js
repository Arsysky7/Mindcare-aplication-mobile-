import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { useMoodStore } from '../../store/moodStore';
import { useAppointmentStore } from '../../store/appointmentStore';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { MoodSelector } from '../../components/mood/MoodSelector';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import SOSButton from '../../components/emergency/SOSButton';

/**
 * Home Screen / Dashboard
 * Main screen showing mood tracker, appointments, and quick actions
 */
export default function HomeScreen({ navigation }) {
  const { user } = useAuthStore();
  const { journals, addJournal, loadJournals } = useMoodStore();
  const { appointments, loadAppointments } = useAppointmentStore();

  const [selectedMood, setSelectedMood] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Get today's appointments
  const todayAppointments = appointments.filter(apt => {
    const today = new Date().toDateString();
    const aptDate = new Date(apt.date).toDateString();
    return aptDate === today && apt.status === 'upcoming';
  });

  // Get recent journals (last 2)
  const recentJournals = journals.slice(0, 2);

  const handleMoodSelect = async (moodId) => {
    setSelectedMood(moodId);
    // Auto-save quick mood entry
    await addJournal({
      mood: moodId,
      date: new Date(),
      tags: [],
      note: '',
    });
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([loadJournals(), loadAppointments()]);
    setIsRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.userName}>Hi, {user?.name || 'User'}! 👋</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Text style={styles.notificationIcon}>🔔</Text>
        </TouchableOpacity>
      </View>

      {/* Mood Tracker Widget */}
      <Card elevated style={styles.moodCard}>
        <Text style={styles.sectionTitle}>How are you feeling?</Text>
        <MoodSelector
          selectedMood={selectedMood}
          onSelectMood={handleMoodSelect}
          size="medium"
        />
        {selectedMood && (
          <TouchableOpacity
            onPress={() => navigation.navigate('AddJournal')}
            style={styles.addDetailsButton}
          >
            <Text style={styles.addDetailsText}>Add details →</Text>
          </TouchableOpacity>
        )}
      </Card>

      {/* Upcoming Appointment */}
      {todayAppointments.length > 0 && (
        <>
          <Text style={styles.sectionHeader}>Upcoming Appointment</Text>
          <Card elevated onPress={() => navigation.navigate('Appointments')}>
            <View style={styles.appointmentCard}>
              <View style={styles.appointmentIcon}>
                <Text style={styles.appointmentIconText}>📅</Text>
              </View>
              <View style={styles.appointmentInfo}>
                <Text style={styles.appointmentTime}>
                  Today, {todayAppointments[0].time}
                </Text>
                <Text style={styles.appointmentCounselor}>
                  {todayAppointments[0].counselor.name}
                </Text>
                <Text style={styles.appointmentMethod}>
                  {todayAppointments[0].method === 'video' ? '📹 Video Consultation' :
                   todayAppointments[0].method === 'voice' ? '📞 Voice Call' :
                   '💬 Chat'}
                </Text>
              </View>
            </View>
            <Button
              title="Join Now"
              onPress={() => console.log('Join consultation')}
              fullWidth
              style={styles.joinButton}
            />
          </Card>
        </>
      )}

      {/* Quick Actions */}
      <Text style={styles.sectionHeader}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <QuickActionCard
          icon="📝"
          label="Journal"
          onPress={() => navigation.navigate('Journal')}
        />
        <QuickActionCard
          icon="👤"
          label="Find Doctor"
          onPress={() => navigation.navigate('Counselor')}
        />
        <QuickActionCard
          icon="🆘"
          label="Emergency"
          onPress={() => navigation.navigate('CrisisAssessment')}
        />
      </View>

      {/* Recent Journals */}
      <View style={styles.journalsHeader}>
        <Text style={styles.sectionHeader}>Recent Journals</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Journal')}>
          <Text style={styles.seeAllText}>See All →</Text>
        </TouchableOpacity>
      </View>

      {recentJournals.length > 0 ? (
        recentJournals.map((journal) => (
          <Card key={journal.id} onPress={() => navigation.navigate('Journal')}>
            <View style={styles.journalCard}>
              <Text style={styles.journalEmoji}>
                {journal.mood === 'great' ? '😊' :
                 journal.mood === 'good' ? '😐' :
                 journal.mood === 'sad' ? '😔' :
                 journal.mood === 'anxious' ? '😰' : '😴'}
              </Text>
              <View style={styles.journalInfo}>
                <Text style={styles.journalTitle}>
                  {journal.title || 'Mood Entry'}
                </Text>
                <Text style={styles.journalTime}>
                  {new Date(journal.timestamp).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </Card>
        ))
      ) : (
        <Card>
          <Text style={styles.emptyText}>No journal entries yet</Text>
          <Button
            title="Start Journaling"
            onPress={() => navigation.navigate('AddJournal')}
            variant="outline"
            size="small"
            style={styles.startJournalingButton}
          />
        </Card>
      )}

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>

    {/* SOS Emergency Button */}
    <SOSButton navigation={navigation} />
  </View>
  );
}

// Quick Action Card Component
const QuickActionCard = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.actionCard} onPress={onPress}>
    <Text style={styles.actionIcon}>{icon}</Text>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    paddingTop: SPACING.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  greeting: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
  },
  userName: {
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    marginTop: SPACING.xs,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  notificationIcon: {
    fontSize: 24,
  },
  moodCard: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  addDetailsButton: {
    alignSelf: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.sm,
  },
  addDetailsText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
  sectionHeader: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    marginTop: SPACING.lg,
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  appointmentIcon: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  appointmentIconText: {
    fontSize: 24,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentTime: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  appointmentCounselor: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  appointmentMethod: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textTertiary,
  },
  joinButton: {
    marginTop: SPACING.sm,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  actionLabel: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.textPrimary,
  },
  journalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  seeAllText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
  journalCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  journalEmoji: {
    fontSize: 32,
    marginRight: SPACING.md,
  },
  journalInfo: {
    flex: 1,
  },
  journalTitle: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  journalTime: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textTertiary,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  startJournalingButton: {
    marginTop: SPACING.sm,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});
