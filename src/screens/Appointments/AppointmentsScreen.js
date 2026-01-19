import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAppointmentStore } from '../../store/appointmentStore';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import withSOSButton from '../../components/emergency/withSOSButton';

const TABS = ['Upcoming', 'Completed', 'Cancelled'];

function AppointmentsScreen({ navigation }) {
  const [selectedTab, setSelectedTab] = useState('Upcoming');
  const { appointments } = useAppointmentStore();

  const filteredAppointments = appointments.filter((apt) => {
    if (selectedTab === 'Upcoming') return apt.status === 'upcoming';
    if (selectedTab === 'Completed') return apt.status === 'completed';
    if (selectedTab === 'Cancelled') return apt.status === 'cancelled';
    return true;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const renderAppointmentCard = ({ item }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <Text style={styles.avatar}>{item.counselor.avatar}</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.counselorName}>{item.counselor.name}</Text>
          <Text style={styles.specialty}>{item.counselor.specialty}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: item.status === 'upcoming' ? '#dbeafe' : item.status === 'completed' ? '#d1fae5' : '#fee2e2' }]}>
          <Text style={[styles.statusText, { color: item.status === 'upcoming' ? '#3b82f6' : item.status === 'completed' ? '#10b981' : '#ef4444' }]}>
            {item.status}
          </Text>
        </View>
      </View>
      <View style={styles.cardDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailIcon}>📅</Text>
          <Text style={styles.detailText}>{formatDate(item.date)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailIcon}>🕐</Text>
          <Text style={styles.detailText}>{item.time}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailIcon}>{item.method === 'chat' ? '💬' : item.method === 'video' ? '📹' : '📞'}</Text>
          <Text style={styles.detailText}>{item.method === 'chat' ? 'Chat' : item.method === 'video' ? 'Video Call' : 'Voice Call'}</Text>
        </View>
      </View>
      {item.notes && (
        <Text style={styles.notes} numberOfLines={2}>{item.notes}</Text>
      )}
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📅</Text>
      <Text style={styles.emptyTitle}>No {selectedTab} Appointments</Text>
      <Text style={styles.emptySubtitle}>
        {selectedTab === 'Upcoming' ? 'Book a session with a counselor to get started' : `You have no ${selectedTab.toLowerCase()} appointments`}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Appointments</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.tabsContainer}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.tabActive]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredAppointments}
        renderItem={renderAppointmentCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING.lg, paddingTop: SPACING.xl, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  backText: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.primary },
  headerTitle: { fontSize: TYPOGRAPHY.fontSize.lg, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary },
  tabsContainer: { flexDirection: 'row', backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  tab: { flex: 1, paddingVertical: SPACING.md, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: COLORS.primary },
  tabText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary, fontWeight: TYPOGRAPHY.fontWeight.medium },
  tabTextActive: { color: COLORS.primary, fontWeight: TYPOGRAPHY.fontWeight.semiBold },
  listContent: { padding: SPACING.lg },
  card: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg, padding: SPACING.lg, marginBottom: SPACING.md, ...SHADOWS.sm },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
  avatar: { fontSize: 40, width: 56, height: 56, borderRadius: BORDER_RADIUS.md, backgroundColor: COLORS.surface, textAlign: 'center', lineHeight: 56 },
  cardInfo: { flex: 1, marginLeft: SPACING.md },
  counselorName: { fontSize: TYPOGRAPHY.fontSize.base, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary },
  specialty: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary, marginTop: 2 },
  statusBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: BORDER_RADIUS.sm },
  statusText: { fontSize: TYPOGRAPHY.fontSize.xs, fontWeight: TYPOGRAPHY.fontWeight.semiBold, textTransform: 'capitalize' },
  cardDetails: { marginBottom: SPACING.sm },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xs },
  detailIcon: { fontSize: 16, marginRight: SPACING.sm },
  detailText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary },
  notes: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textTertiary, fontStyle: 'italic' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: SPACING['4xl'] },
  emptyEmoji: { fontSize: 64, marginBottom: SPACING.lg },
  emptyTitle: { fontSize: TYPOGRAPHY.fontSize.xl, fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.textPrimary, marginBottom: SPACING.sm },
  emptySubtitle: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textSecondary, textAlign: 'center' },
});

export default withSOSButton(AppointmentsScreen);
