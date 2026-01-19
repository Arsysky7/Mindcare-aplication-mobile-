import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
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
 * Crisis Assessment Screen
 * Quick assessment to determine appropriate support level
 */
const CrisisAssessmentScreen = ({ navigation }) => {
  const { submitAssessment, activateEmergency } = useEmergencyStore();
  const [answers, setAnswers] = useState({
    inImmediateDanger: null,
    hasHarmThoughts: null,
    isAlone: null,
  });

  const handleAnswer = (question, value) => {
    setAnswers((prev) => ({
      ...prev,
      [question]: value,
    }));
  };

  const handleContinue = () => {
    activateEmergency();
    const crisisLevel = submitAssessment(answers);
    navigation.navigate('EmergencySupport', { crisisLevel });
  };

  const handleSkip = () => {
    activateEmergency();
    const defaultAnswers = {
      inImmediateDanger: false,
      hasHarmThoughts: false,
      isAlone: false,
    };
    const crisisLevel = submitAssessment(defaultAnswers);
    navigation.navigate('EmergencySupport', { crisisLevel });
  };

  const allAnswered =
    answers.inImmediateDanger !== null &&
    answers.hasHarmThoughts !== null &&
    answers.isAlone !== null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Crisis Assessment</Text>
        </View>

        {/* Introduction */}
        <View style={styles.introContainer}>
          <Text style={styles.introText}>
            Bantu kami memahami kondisi Anda untuk memberikan bantuan yang
            tepat:
          </Text>
        </View>

        {/* Questions */}
        <View style={styles.questionsContainer}>
          {/* Question 1 */}
          <View style={styles.questionBlock}>
            <Text style={styles.questionNumber}>1.</Text>
            <Text style={styles.questionText}>
              Apakah Anda merasa dalam bahaya segera?
            </Text>
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  answers.inImmediateDanger === true && styles.optionSelected,
                ]}
                onPress={() => handleAnswer('inImmediateDanger', true)}
              >
                <View
                  style={[
                    styles.radio,
                    answers.inImmediateDanger === true && styles.radioSelected,
                  ]}
                >
                  {answers.inImmediateDanger === true && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text
                  style={[
                    styles.optionText,
                    answers.inImmediateDanger === true &&
                      styles.optionTextSelected,
                  ]}
                >
                  Ya
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.optionButton,
                  answers.inImmediateDanger === false && styles.optionSelected,
                ]}
                onPress={() => handleAnswer('inImmediateDanger', false)}
              >
                <View
                  style={[
                    styles.radio,
                    answers.inImmediateDanger === false &&
                      styles.radioSelected,
                  ]}
                >
                  {answers.inImmediateDanger === false && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text
                  style={[
                    styles.optionText,
                    answers.inImmediateDanger === false &&
                      styles.optionTextSelected,
                  ]}
                >
                  Tidak
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Question 2 */}
          <View style={styles.questionBlock}>
            <Text style={styles.questionNumber}>2.</Text>
            <Text style={styles.questionText}>
              Apakah Anda memiliki pikiran untuk menyakiti diri?
            </Text>
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  answers.hasHarmThoughts === true && styles.optionSelected,
                ]}
                onPress={() => handleAnswer('hasHarmThoughts', true)}
              >
                <View
                  style={[
                    styles.radio,
                    answers.hasHarmThoughts === true && styles.radioSelected,
                  ]}
                >
                  {answers.hasHarmThoughts === true && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text
                  style={[
                    styles.optionText,
                    answers.hasHarmThoughts === true &&
                      styles.optionTextSelected,
                  ]}
                >
                  Ya
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.optionButton,
                  answers.hasHarmThoughts === false && styles.optionSelected,
                ]}
                onPress={() => handleAnswer('hasHarmThoughts', false)}
              >
                <View
                  style={[
                    styles.radio,
                    answers.hasHarmThoughts === false && styles.radioSelected,
                  ]}
                >
                  {answers.hasHarmThoughts === false && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text
                  style={[
                    styles.optionText,
                    answers.hasHarmThoughts === false &&
                      styles.optionTextSelected,
                  ]}
                >
                  Tidak
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Question 3 */}
          <View style={styles.questionBlock}>
            <Text style={styles.questionNumber}>3.</Text>
            <Text style={styles.questionText}>
              Apakah Anda sendirian saat ini?
            </Text>
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  answers.isAlone === true && styles.optionSelected,
                ]}
                onPress={() => handleAnswer('isAlone', true)}
              >
                <View
                  style={[
                    styles.radio,
                    answers.isAlone === true && styles.radioSelected,
                  ]}
                >
                  {answers.isAlone === true && <View style={styles.radioDot} />}
                </View>
                <Text
                  style={[
                    styles.optionText,
                    answers.isAlone === true && styles.optionTextSelected,
                  ]}
                >
                  Ya
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.optionButton,
                  answers.isAlone === false && styles.optionSelected,
                ]}
                onPress={() => handleAnswer('isAlone', false)}
              >
                <View
                  style={[
                    styles.radio,
                    answers.isAlone === false && styles.radioSelected,
                  ]}
                >
                  {answers.isAlone === false && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text
                  style={[
                    styles.optionText,
                    answers.isAlone === false && styles.optionTextSelected,
                  ]}
                >
                  Tidak
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              !allAnswered && styles.continueButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!allAnswered}
          >
            <Text style={styles.continueButtonText}>Lanjutkan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>
              Skip - Langsung ke Support
            </Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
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
  backIcon: {
    fontSize: 24,
    color: COLORS.textPrimary,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
  introContainer: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },
  introText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.textSecondary,
    lineHeight: TYPOGRAPHY.lineHeight.relaxed * TYPOGRAPHY.fontSize.base,
  },
  questionsContainer: {
    paddingHorizontal: SPACING.md,
  },
  questionBlock: {
    marginBottom: SPACING.xl,
  },
  questionNumber: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  questionText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    lineHeight: TYPOGRAPHY.lineHeight.relaxed * TYPOGRAPHY.fontSize.base,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  optionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  optionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#F0F0FF',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  radioSelected: {
    borderColor: COLORS.primary,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  optionText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  optionTextSelected: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
  },
  actionContainer: {
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.lg,
  },
  continueButton: {
    height: 50,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  continueButtonDisabled: {
    backgroundColor: COLORS.disabled,
  },
  continueButtonText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.white,
  },
  skipButton: {
    height: 50,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textSecondary,
  },
});

export default CrisisAssessmentScreen;
