import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { SAMPLE_COUNSELORS } from '../../constants/data';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import withSOSButton from '../../components/emergency/withSOSButton';

const SPECIALTIES = ['All', 'Clinical Psychologist', 'Anxiety Specialist', 'Depression Expert', 'Family Counselor'];

function CounselorListScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const filteredCounselors = SAMPLE_COUNSELORS.filter((counselor) => {
    const matchesSearch = counselor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      counselor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || counselor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const renderCounselorCard = ({ item }) => (
    <TouchableOpacity
      style={styles.counselorCard}
      onPress={() => navigation.navigate('CounselorDetail', { counselor: item })}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>{item.avatar}</Text>
          {item.isOnline && <View style={styles.onlineBadge} />}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.counselorName}>{item.name}</Text>
          <Text style={styles.specialty}>{item.specialty}</Text>

          <View style={styles.metaRow}>
            <View style={styles.ratingContainer}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.rating}>{item.rating}</Text>
              <Text style={styles.reviews}>({item.reviewCount})</Text>
            </View>
          </View>

          <View style={styles.methodsRow}>
            {item.methods.map((method, index) => (
              <View key={index} style={[styles.methodBadge, index < item.methods.length - 1 && styles.methodBadgeMargin]}>
                <Text style={styles.methodText}>
                  {method === 'chat' ? '💬' : method === 'video' ? '📹' : '📞'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>From</Text>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Counselor</Text>
        <Text style={styles.headerSubtitle}>Connect with professionals</Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search counselors..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.textTertiary}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {SPECIALTIES.map((specialty) => {
          const isSelected = selectedSpecialty === specialty;
          return (
            <TouchableOpacity
              key={specialty}
              style={[styles.filterChip, isSelected && styles.filterChipActive]}
              onPress={() => setSelectedSpecialty(specialty)}
            >
              <Text style={[styles.filterText, isSelected && styles.filterTextActive]} numberOfLines={1}>
                {specialty}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={styles.resultsText}>
        {filteredCounselors.length} Counselor{filteredCounselors.length !== 1 ? 's' : ''} Available
      </Text>

      <FlatList
        data={filteredCounselors}
        renderItem={renderCounselorCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SPACING.lg, paddingTop: SPACING.xl, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  headerTitle: { fontSize: TYPOGRAPHY.fontSize['2xl'], fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.textPrimary },
  headerSubtitle: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary, marginTop: SPACING.xs },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, margin: SPACING.lg, paddingHorizontal: SPACING.md, borderRadius: BORDER_RADIUS.lg, borderWidth: 1, borderColor: COLORS.border },
  searchIcon: { fontSize: 18, marginRight: SPACING.sm },
  searchInput: { flex: 1, paddingVertical: SPACING.md, fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textPrimary },
  filterContainer: { backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  filterContent: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  filterChip: { flexDirection: 'row', alignItems: 'center', height: 32, minWidth: 70, paddingHorizontal: SPACING.sm, borderRadius: BORDER_RADIUS.full, borderWidth: 1.5, borderColor: COLORS.border, backgroundColor: COLORS.white, marginRight: 6 },
  filterChipActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary },
  filterText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary, fontWeight: TYPOGRAPHY.fontWeight.medium },
  filterTextActive: { color: COLORS.white, fontWeight: TYPOGRAPHY.fontWeight.semiBold },
  resultsText: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm, fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary },
  listContent: { padding: SPACING.lg, paddingTop: SPACING.sm },
  counselorCard: { backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg, marginBottom: SPACING.md, ...SHADOWS.md, overflow: 'hidden' },
  cardContent: { flexDirection: 'row', padding: SPACING.lg },
  avatarContainer: { position: 'relative' },
  avatar: { fontSize: 48, width: 64, height: 64, borderRadius: BORDER_RADIUS.lg, backgroundColor: COLORS.surface, textAlign: 'center', lineHeight: 64 },
  onlineBadge: { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: BORDER_RADIUS.full, backgroundColor: '#10b981', borderWidth: 2, borderColor: COLORS.white },
  infoContainer: { flex: 1, marginLeft: SPACING.md, marginRight: SPACING.sm },
  counselorName: { fontSize: TYPOGRAPHY.fontSize.base, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary, marginBottom: 2 },
  specialty: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.primary, marginBottom: SPACING.xs },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xs },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginRight: SPACING.md },
  star: { fontSize: 14, marginRight: 2 },
  rating: { fontSize: TYPOGRAPHY.fontSize.sm, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary, marginRight: 4 },
  reviews: { fontSize: TYPOGRAPHY.fontSize.xs, color: COLORS.textTertiary },
  methodsRow: { flexDirection: 'row', alignItems: 'center' },
  methodBadge: { width: 24, height: 24, borderRadius: BORDER_RADIUS.sm, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center' },
  methodBadgeMargin: { marginRight: SPACING.xs },
  methodText: { fontSize: 12 },
  priceContainer: { alignItems: 'flex-end', justifyContent: 'center' },
  priceLabel: { fontSize: TYPOGRAPHY.fontSize.xs, color: COLORS.textTertiary, marginBottom: 2 },
  price: { fontSize: TYPOGRAPHY.fontSize.sm, fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.primary },
});

export default withSOSButton(CounselorListScreen);
