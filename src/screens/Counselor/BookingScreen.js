import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAppointmentStore } from '../../store/appointmentStore';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import withSOSButton from '../../components/emergency/withSOSButton';

const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
const METHODS = [
  { id: 'chat', icon: '💬', label: 'Chat', price: 100000 },
  { id: 'voice', icon: '📞', label: 'Voice Call', price: 120000 },
  { id: 'video', icon: '📹', label: 'Video Call', price: 150000 },
];

function BookingScreen({ route, navigation }) {
  const { counselor } = route.params;
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { bookAppointment } = useAppointmentStore();

  const formatPrice = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

  const handleBooking = async () => {
    if (!selectedTime) {
      Alert.alert('Time Required', 'Please select a time slot');
      return;
    }
    if (!selectedMethod) {
      Alert.alert('Method Required', 'Please select consultation method');
      return;
    }

    setIsLoading(true);
    const result = await bookAppointment({
      counselor,
      date: selectedDate.toISOString(),
      time: selectedTime,
      method: selectedMethod,
      notes: notes.trim(),
    });
    setIsLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Appointment booked successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Main', { screen: 'Home' }) },
      ]);
    } else {
      Alert.alert('Error', 'Failed to book appointment');
    }
  };

  const selectedMethodData = METHODS.find(m => m.id === selectedMethod);
  const totalPrice = selectedMethodData ? selectedMethodData.price : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.counselorCard}>
          <Text style={styles.counselorAvatar}>{counselor.avatar}</Text>
          <View style={styles.counselorInfo}>
            <Text style={styles.counselorName}>{counselor.name}</Text>
            <Text style={styles.counselorSpecialty}>{counselor.specialty}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Time Slot</Text>
          <View style={styles.timeSlotsGrid}>
            {TIME_SLOTS.map((time) => (
              <TouchableOpacity
                key={time}
                style={[styles.timeSlot, selectedTime === time && styles.timeSlotSelected]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[styles.timeText, selectedTime === time && styles.timeTextSelected]}>{time}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Consultation Method</Text>
          <View style={styles.methodsGrid}>
            {METHODS.map((method) => (
              <TouchableOpacity
                key={method.id}
                style={[styles.methodCard, selectedMethod === method.id && styles.methodCardSelected]}
                onPress={() => setSelectedMethod(method.id)}
              >
                <Text style={styles.methodIcon}>{method.icon}</Text>
                <Text style={[styles.methodLabel, selectedMethod === method.id && styles.methodLabelSelected]}>
                  {method.label}
                </Text>
                <Text style={[styles.methodPrice, selectedMethod === method.id && styles.methodPriceSelected]}>
                  {formatPrice(method.price)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
          <Input
            placeholder="Tell us what you'd like to discuss..."
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Payment</Text>
          <Text style={styles.totalPrice}>{formatPrice(totalPrice)}</Text>
        </View>
        <Button
          title="Confirm Booking"
          onPress={handleBooking}
          loading={isLoading}
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING.lg, paddingTop: SPACING.xl, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  backText: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.primary },
  headerTitle: { fontSize: TYPOGRAPHY.fontSize.lg, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary },
  counselorCard: { flexDirection: 'row', backgroundColor: COLORS.white, margin: SPACING.lg, padding: SPACING.lg, borderRadius: BORDER_RADIUS.lg, ...SHADOWS.sm },
  counselorAvatar: { fontSize: 48, width: 64, height: 64, borderRadius: BORDER_RADIUS.lg, backgroundColor: COLORS.surface, textAlign: 'center', lineHeight: 64 },
  counselorInfo: { marginLeft: SPACING.md, justifyContent: 'center' },
  counselorName: { fontSize: TYPOGRAPHY.fontSize.base, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary },
  counselorSpecialty: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textSecondary, marginTop: 2 },
  section: { backgroundColor: COLORS.white, padding: SPACING.lg, marginTop: SPACING.md },
  sectionTitle: { fontSize: TYPOGRAPHY.fontSize.base, fontWeight: TYPOGRAPHY.fontWeight.semiBold, color: COLORS.textPrimary, marginBottom: SPACING.md },
  timeSlotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  timeSlot: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, borderRadius: BORDER_RADIUS.md, borderWidth: 1.5, borderColor: COLORS.border, backgroundColor: COLORS.white },
  timeSlotSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  timeText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textPrimary, fontWeight: TYPOGRAPHY.fontWeight.medium },
  timeTextSelected: { color: COLORS.white, fontWeight: TYPOGRAPHY.fontWeight.semiBold },
  methodsGrid: { flexDirection: 'row', gap: SPACING.md },
  methodCard: { flex: 1, padding: SPACING.md, borderRadius: BORDER_RADIUS.md, borderWidth: 1.5, borderColor: COLORS.border, backgroundColor: COLORS.white, alignItems: 'center' },
  methodCardSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  methodIcon: { fontSize: 32, marginBottom: SPACING.xs },
  methodLabel: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.textPrimary, fontWeight: TYPOGRAPHY.fontWeight.medium, marginBottom: 4 },
  methodLabelSelected: { color: COLORS.white },
  methodPrice: { fontSize: TYPOGRAPHY.fontSize.xs, color: COLORS.textSecondary },
  methodPriceSelected: { color: COLORS.white },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.borderLight, ...SHADOWS.lg },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.md },
  totalLabel: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textSecondary },
  totalPrice: { fontSize: TYPOGRAPHY.fontSize.xl, fontWeight: TYPOGRAPHY.fontWeight.bold, color: COLORS.primary },
});

export default withSOSButton(BookingScreen);
