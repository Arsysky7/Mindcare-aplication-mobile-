import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useMoodStore } from '../../store/moodStore';
import { Input } from '../../components/common/Input';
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

const SUGGESTED_TAGS = [
  'Work', 'Family', 'Friends', 'Health', 'Anxiety',
  'Happy', 'Stressed', 'Tired', 'Excited', 'Grateful',
  'Sad', 'Productive', 'Relaxed', 'Overwhelmed'
];

/**
 * Add Journal Screen
 * Form to add new mood journal entry
 */
function AddJournalScreen({ navigation }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { addJournal } = useMoodStore();

  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSave = async () => {
    if (!selectedMood) {
      Alert.alert('Mood Required', 'Please select how you\'re feeling');
      return;
    }

    setIsLoading(true);

    const journalData = {
      mood: selectedMood,
      note: note.trim(),
      tags: selectedTags,
      date: new Date().toISOString(),
    };

    const result = await addJournal(journalData);
    setIsLoading(false);

    if (result.success) {
      Alert.alert(
        'Success',
        'Journal entry saved!',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } else {
      Alert.alert('Error', 'Failed to save journal entry');
    }
  };

  const renderMoodSelector = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>How are you feeling?</Text>
      <Text style={styles.sectionSubtitle}>Select your current mood</Text>

      <View style={styles.moodsGrid}>
        {MOODS.map((mood) => {
          const isSelected = selectedMood === mood.id;

          return (
            <TouchableOpacity
              key={mood.id}
              style={[
                styles.moodButton,
                isSelected && {
                  borderColor: mood.color,
                  backgroundColor: `${mood.color}15`,
                },
              ]}
              onPress={() => setSelectedMood(mood.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              <Text
                style={[
                  styles.moodLabel,
                  isSelected && { color: mood.color, fontWeight: '600' },
                ]}
              >
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  const renderNoteInput = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>What's on your mind?</Text>
      <Text style={styles.sectionSubtitle}>Write down your thoughts (optional)</Text>

      <Input
        placeholder="Today I feel..."
        value={note}
        onChangeText={setNote}
        multiline
        numberOfLines={6}
        style={styles.noteInput}
      />
    </View>
  );

  const renderTagsSelector = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Add Tags</Text>
      <Text style={styles.sectionSubtitle}>Help categorize your mood (optional)</Text>

      <View style={styles.tagsGrid}>
        {SUGGESTED_TAGS.map((tag) => {
          const isSelected = selectedTags.includes(tag);

          return (
            <TouchableOpacity
              key={tag}
              style={[
                styles.tagChip,
                isSelected && styles.tagChipSelected,
              ]}
              onPress={() => handleTagToggle(tag)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.tagText,
                  isSelected && styles.tagTextSelected,
                ]}
              >
                {tag}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Journal Entry</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {renderMoodSelector()}
        {renderNoteInput()}
        {renderTagsSelector()}

        <View style={styles.footer}>
          <Button
            title="Save Journal"
            onPress={handleSave}
            loading={isLoading}
            fullWidth
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    paddingTop: SPACING.xl,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: COLORS.textSecondary,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING['2xl'],
  },
  section: {
    marginBottom: SPACING['2xl'],
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  sectionSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },
  moodsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  moodButton: {
    flex: 1,
    minWidth: '28%',
    aspectRatio: 1,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.md,
    ...SHADOWS.sm,
  },
  moodEmoji: {
    fontSize: 40,
    marginBottom: SPACING.sm,
  },
  moodLabel: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  noteInput: {
    marginBottom: 0,
  },
  tagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  tagChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  tagChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tagText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  tagTextSelected: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
  footer: {
    marginTop: SPACING.xl,
  },
});

export default withSOSButton(AddJournalScreen);
