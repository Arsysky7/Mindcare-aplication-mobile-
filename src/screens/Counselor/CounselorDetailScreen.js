import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Button } from '../../components/common/Button';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import withSOSButton from '../../components/emergency/withSOSButton';

function CounselorDetailScreen({ route, navigation }) {
  const { counselor } = route.params;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.avatarSection}>
            <Text style={styles.avatarLarge}>{counselor.avatar}</Text>
            {counselor.isOnline && (
              <View style={styles.onlineBadge}>
                <Text style={styles.onlineText}>● Online</Text>
              </View>
            )}
          </View>
          <Text style={styles.name}>{counselor.name}</Text>
          <Text style={styles.specialty}>{counselor.specialty}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.ratingText}>{counselor.rating}</Text>
            <Text style={styles.reviewCount}>({counselor.reviewCount} reviews)</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.aboutText}>{counselor.about}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {counselor.education.map((edu, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{edu}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          <Text style={styles.experienceText}>{counselor.experience} in practice</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Languages</Text>
          <View style={styles.tagsRow}>
            {counselor.languages.map((lang, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{lang}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Consultation Methods</Text>
          <View style={styles.methodsGrid}>
            {counselor.methods.map((method, index) => (
              <View key={index} style={styles.methodCard}>
                <Text style={styles.methodIcon}>
                  {method === 'chat' ? '💬' : method === 'video' ? '📹' : '📞'}
                </Text>
                <Text style={styles.methodLabel}>
                  {method === 'chat' ? 'Chat' : method === 'video' ? 'Video' : 'Voice'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>Starting from</Text>
          <Text style={styles.priceText}>{formatPrice(counselor.price)}</Text>
        </View>
        <Button
          title="Book Session"
          onPress={() => navigation.navigate('Booking', { counselor })}
          style={styles.bookButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.white, padding: SPACING.xl, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  backButton: { position: 'absolute', top: SPACING.xl, left: SPACING.lg, zIndex: 10, padding: SPACING.sm },
  backButtonText: { fontSize: 28, color: COLORS.textPrimary },
  avatarSection: { alignItems: 'center', marginTop: SPACING.xl },
  avatarLarge: { fontSize: 80, width: 120, height: 120, borderRadius: BORDER_RADIUS.xl, backgroundColor: COLORS.surface, textAlign: 'center', lineHeight: 120 },
  onlineBadge: { marginTop: SPACING.sm, paddingHorizontal: SPACING.md, paddingVertical: 4, backgroundColor: '#d1fae5', borderRadius: BORDER_RADIUS.full },
  onlineText: { fontSize: TYPOGRAPHY.fontSize.xs, color: '#10b981', fontWeight: TYPOGRAPHY.fontWeight.semiBold },
  name: { fontSize: TYPOGRAPHY.fontSize.xl, fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.textPrimary, marginTop: SPACING.md },
  specialty: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.primary, marginTop: SPACING.xs },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: SPACING.sm },
  star: { fontSize: 16, marginRight: 4 },
  ratingText: { fontSize: TYPOGRAPHY.fontSize.base, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary, marginRight: 4 },
  reviewCount: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textTertiary },
  section: { backgroundColor: COLORS.white, padding: SPACING.lg, marginTop: SPACING.md },
  sectionTitle: { fontSize: TYPOGRAPHY.fontSize.lg, fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.textPrimary, marginBottom: SPACING.md },
  aboutText: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textSecondary, lineHeight: 24 },
  listItem: { flexDirection: 'row', marginBottom: SPACING.sm },
  bullet: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textSecondary, marginRight: SPACING.sm },
  listText: { flex: 1, fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textSecondary, lineHeight: 22 },
  experienceText: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textSecondary },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  tag: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, backgroundColor: COLORS.surface, borderRadius: BORDER_RADIUS.full },
  tagText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.primary, fontWeight: TYPOGRAPHY.fontWeight.medium },
  methodsGrid: { flexDirection: 'row', gap: SPACING.md },
  methodCard: { flex: 1, backgroundColor: COLORS.surface, padding: SPACING.md, borderRadius: BORDER_RADIUS.md, alignItems: 'center' },
  methodIcon: { fontSize: 32, marginBottom: SPACING.xs },
  methodLabel: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textPrimary, fontWeight: TYPOGRAPHY.fontWeight.medium },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.borderLight, ...SHADOWS.lg },
  priceSection: { marginBottom: SPACING.sm },
  priceLabel: { fontSize: TYPOGRAPHY.fontSize.xs, color: COLORS.textTertiary },
  priceText: { fontSize: TYPOGRAPHY.fontSize.lg, fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.primary },
  bookButton: { marginTop: SPACING.sm },
});

export default withSOSButton(CounselorDetailScreen);
