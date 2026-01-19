import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import withSOSButton from '../../components/emergency/withSOSButton';

const TOPICS = [
  { id: '1', title: 'Managing Anxiety', category: 'Mental Health', replies: 45, emoji: '😰' },
  { id: '2', title: 'Dealing with Depression', category: 'Support', replies: 32, emoji: '💙' },
  { id: '3', title: 'Work-Life Balance Tips', category: 'Lifestyle', replies: 28, emoji: '⚖️' },
  { id: '4', title: 'Meditation for Beginners', category: 'Wellness', replies: 56, emoji: '🧘' },
  { id: '5', title: 'Stress Management', category: 'Tips', replies: 41, emoji: '😌' },
];

function ForumScreen() {
  const renderTopicCard = ({ item }) => (
    <TouchableOpacity style={styles.topicCard} activeOpacity={0.7}>
      <View style={styles.topicHeader}>
        <Text style={styles.topicEmoji}>{item.emoji}</Text>
        <View style={styles.topicInfo}>
          <Text style={styles.topicTitle}>{item.title}</Text>
          <Text style={styles.topicCategory}>{item.category}</Text>
        </View>
        <View style={styles.repliesContainer}>
          <Text style={styles.repliesIcon}>💬</Text>
          <Text style={styles.repliesCount}>{item.replies}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community Forum</Text>
        <Text style={styles.headerSubtitle}>Share and connect with others</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Popular Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent}>
            {['All', 'Mental Health', 'Support', 'Tips', 'Wellness'].map((cat) => (
              <TouchableOpacity key={cat} style={styles.categoryChip}>
                <Text style={styles.categoryText}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.topicsSection}>
          <View style={styles.topicsSectionHeader}>
            <Text style={styles.sectionTitle}>Recent Discussions</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={TOPICS}
            renderItem={renderTopicCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  headerTitle: { fontSize: TYPOGRAPHY.fontSize['2xl'], fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.textPrimary },
  headerSubtitle: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary, marginTop: SPACING.xs },
  categoriesSection: { backgroundColor: COLORS.white, paddingVertical: SPACING.lg, marginTop: SPACING.md },
  sectionTitle: { fontSize: TYPOGRAPHY.fontSize.base, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary, paddingHorizontal: SPACING.lg, marginBottom: SPACING.md },
  categoriesContent: { paddingHorizontal: SPACING.lg, gap: SPACING.sm },
  categoryChip: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: BORDER_RADIUS.full, backgroundColor: COLORS.surface, borderWidth: 1.5, borderColor: COLORS.border },
  categoryText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textPrimary, fontWeight: TYPOGRAPHY.fontWeight.medium },
  topicsSection: { backgroundColor: COLORS.white, padding: SPACING.lg, marginTop: SPACING.md },
  topicsSectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
  viewAllText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.primary, fontWeight: TYPOGRAPHY.fontWeight.medium },
  topicCard: { backgroundColor: COLORS.surface, borderRadius: BORDER_RADIUS.lg, padding: SPACING.md, marginBottom: SPACING.md },
  topicHeader: { flexDirection: 'row', alignItems: 'center' },
  topicEmoji: { fontSize: 32, marginRight: SPACING.md },
  topicInfo: { flex: 1 },
  topicTitle: { fontSize: TYPOGRAPHY.fontSize.base, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary },
  topicCategory: { fontSize: TYPOGRAPHY.fontSize.xs, color: COLORS.primary, marginTop: 2 },
  repliesContainer: { alignItems: 'center' },
  repliesIcon: { fontSize: 16 },
  repliesCount: { fontSize: TYPOGRAPHY.fontSize.xs, color: COLORS.textTertiary, marginTop: 2 },
  fab: { position: 'absolute', right: SPACING.lg, bottom: SPACING.lg, width: 56, height: 56, borderRadius: BORDER_RADIUS.full, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', ...SHADOWS.lg },
  fabIcon: { fontSize: 32, color: COLORS.white, fontWeight: TYPOGRAPHY.fontWeight.light },
});

export default withSOSButton(ForumScreen);
