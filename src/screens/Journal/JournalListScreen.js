import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useMoodStore } from '../../store/moodStore';
import { Button } from '../../components/common/Button';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import withSOSButton from '../../components/emergency/withSOSButton';

const MOODS = [
  { id: 'great', emoji: '😄', label: 'Great', color: '#10b981' },
  { id: 'good', emoji: '🙂', label: 'Good', color: '#3b82f6' },
  { id: 'okay', emoji: '😐', label: 'Okay', color: '#f59e0b' },
  { id: 'bad', emoji: '☹️', label: 'Bad', color: '#ef4444' },
  { id: 'terrible', emoji: '😢', label: 'Terrible', color: '#991b1b' },
];

/**
 * Journal List Screen
 * Displays mood journal entries with calendar and mood filtering
 */
function JournalListScreen({ navigation }) {
  const { journals } = useMoodStore();
  const [selectedMood, setSelectedMood] = useState(null);

  const filteredJournals = selectedMood
    ? journals.filter((j) => j.mood === selectedMood)
    : journals;

  const getMoodConfig = (mood) => {
    return MOODS.find((m) => m.id === mood) || MOODS[2];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderJournalCard = ({ item }) => {
    const moodConfig = getMoodConfig(item.mood);

    return (
      <TouchableOpacity style={styles.journalCard} activeOpacity={0.7}>
        <View style={styles.cardHeader}>
          <View style={styles.moodContainer}>
            <Text style={styles.moodEmoji}>{moodConfig.emoji}</Text>
            <View>
              <Text style={styles.moodLabel}>{moodConfig.label}</Text>
              <Text style={styles.journalDate}>{formatDate(item.date)}</Text>
            </View>
          </View>
          <Text style={styles.journalTime}>{formatTime(item.timestamp)}</Text>
        </View>

        {item.note && (
          <Text style={styles.journalNote} numberOfLines={3}>
            {item.note}
          </Text>
        )}

        {item.tags && item.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {item.tags.slice(0, 3).map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
            {item.tags.length > 3 && (
              <Text style={styles.moreTagsText}>+{item.tags.length - 3}</Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderMoodFilter = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.moodFilterContainer}
      contentContainerStyle={styles.moodFilterContent}
    >
      <TouchableOpacity
        style={[
          styles.moodFilterChip,
          !selectedMood && styles.moodFilterChipActive,
        ]}
        onPress={() => setSelectedMood(null)}
      >
        <Text
          style={[
            styles.moodFilterText,
            !selectedMood && styles.moodFilterTextActive,
          ]}
        >
          All ({journals.length})
        </Text>
      </TouchableOpacity>

      {MOODS.map((mood) => {
        const count = journals.filter((j) => j.mood === mood.id).length;
        const isSelected = selectedMood === mood.id;

        return (
          <TouchableOpacity
            key={mood.id}
            style={[
              styles.moodFilterChip,
              isSelected && {
                ...styles.moodFilterChipActive,
                borderColor: mood.color,
                backgroundColor: `${mood.color}15`,
              },
            ]}
            onPress={() => setSelectedMood(mood.id)}
          >
            <Text style={styles.moodFilterEmoji}>{mood.emoji}</Text>
            <Text
              style={[
                styles.moodFilterText,
                isSelected && { ...styles.moodFilterTextActive, color: mood.color },
              ]}
            >
              {mood.label} ({count})
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.headerTitle}>Mood Journal</Text>
        <Text style={styles.headerSubtitle}>Track your emotional journey</Text>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>📔</Text>
      <Text style={styles.emptyTitle}>No Journal Entries Yet</Text>
      <Text style={styles.emptySubtitle}>
        Start tracking your mood and thoughts today
      </Text>
      <Button
        title="Add First Entry"
        onPress={() => navigation.navigate('AddJournal')}
        style={styles.emptyButton}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderMoodFilter()}

      {filteredJournals.length === 0 ? (
        renderEmpty()
      ) : (
        <>
          <FlatList
            data={filteredJournals}
            renderItem={renderJournalCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          <TouchableOpacity
            style={styles.fab}
            onPress={() => navigation.navigate('AddJournal')}
            activeOpacity={0.8}
          >
            <Text style={styles.fabIcon}>+</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  moodFilterContainer: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  moodFilterContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  moodFilterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    marginRight: SPACING.sm,
  },
  moodFilterChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: `${COLORS.primary}10`,
  },
  moodFilterEmoji: {
    fontSize: 18,
    marginRight: SPACING.xs,
  },
  moodFilterText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  moodFilterTextActive: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  journalCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  moodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 32,
    marginRight: SPACING.md,
  },
  moodLabel: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
  },
  journalDate: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  journalTime: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textTertiary,
  },
  journalNote: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    alignItems: 'center',
  },
  tag: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  tagText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  moreTagsText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textTertiary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  emptyButton: {
    paddingHorizontal: SPACING.xl,
  },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
    bottom: SPACING.lg,
    width: 56,
    height: 56,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.lg,
  },
  fabIcon: {
    fontSize: 32,
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.fontWeight.light,
  },
});

export default withSOSButton(JournalListScreen);
