import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Vibration,
} from 'react-native';
import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  BORDER_RADIUS,
  SHADOWS,
} from '../../constants/theme';

/**
 * Breathing Exercise Screen
 * Guided breathing exercise for panic attacks or anxiety
 * Uses 4-7-8 breathing technique
 */
const BreathingExerciseScreen = ({ navigation }) => {
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentCycle, setCurrentCycle] = useState(0);
  const [phase, setPhase] = useState('inhale'); // inhale, hold, exhale
  const [timeLeft, setTimeLeft] = useState(4);
  const totalCycles = 10;

  // Animation values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  // Phase durations in seconds
  const phaseDurations = {
    inhale: 4,
    hold: 7,
    exhale: 8,
  };

  // Phase labels
  const phaseLabels = {
    inhale: 'TARIK NAPAS',
    hold: 'TAHAN',
    exhale: 'HEMBUSKAN',
  };

  useEffect(() => {
    let timer;
    if (isActive && !isPaused) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            moveToNextPhase();
            return phaseDurations[getNextPhase()];
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isActive, isPaused, phase]);

  useEffect(() => {
    if (isActive && !isPaused) {
      animateCircle();
    }
  }, [phase, isActive, isPaused]);

  const getNextPhase = () => {
    if (phase === 'inhale') return 'hold';
    if (phase === 'hold') return 'exhale';
    return 'inhale';
  };

  const moveToNextPhase = () => {
    const nextPhase = getNextPhase();
    setPhase(nextPhase);

    // Increment cycle when completing exhale
    if (nextPhase === 'inhale') {
      setCurrentCycle((prev) => {
        const newCycle = prev + 1;
        if (newCycle >= totalCycles) {
          handleComplete();
          return prev;
        }
        return newCycle;
      });
    }

    // Haptic feedback at phase transitions
    Vibration.vibrate(50);
  };

  const animateCircle = () => {
    const duration = phaseDurations[phase] * 1000;

    if (phase === 'inhale') {
      // Expand circle
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1.5,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.7,
          duration,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (phase === 'hold') {
      // Keep circle steady
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1.5,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Contract circle
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.5,
          duration,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
    setCurrentCycle(1);
    setPhase('inhale');
    setTimeLeft(phaseDurations.inhale);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleStop = () => {
    setIsActive(false);
    setIsPaused(false);
    setCurrentCycle(0);
    setPhase('inhale');
    setTimeLeft(phaseDurations.inhale);
    scaleAnim.setValue(1);
    opacityAnim.setValue(1);
  };

  const handleComplete = () => {
    setIsActive(false);
    setIsPaused(false);
    Vibration.vibrate([0, 200, 100, 200]);
    // Could show completion modal or navigate back
  };

  const progressPercentage = (currentCycle / totalCycles) * 100;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Latihan Pernapasan</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Animated Circle */}
        <View style={styles.circleContainer}>
          <Animated.View
            style={[
              styles.circle,
              {
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim,
              },
            ]}
          >
            <View style={styles.circleDot} />
          </Animated.View>
        </View>

        {/* Phase Label */}
        <Text style={styles.phaseLabel}>{phaseLabels[phase]}</Text>
        <Text style={styles.phaseTime}>({timeLeft} detik)</Text>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${progressPercentage}%` }]}
            />
          </View>
          <Text style={styles.cycleText}>
            Siklus: {currentCycle}/{totalCycles}
          </Text>
        </View>

        {/* Control Buttons */}
        <View style={styles.controls}>
          {!isActive ? (
            <TouchableOpacity style={styles.startButton} onPress={handleStart}>
              <Text style={styles.startButtonText}>Mulai</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={styles.pauseButton}
                onPress={handlePause}
              >
                <Text style={styles.pauseButtonText}>
                  {isPaused ? 'Lanjutkan' : 'Pause'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.stopButton} onPress={handleStop}>
                <Text style={styles.stopButtonText}>Stop</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Instructions */}
        {!isActive && (
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>
              Teknik Pernapasan 4-7-8
            </Text>
            <Text style={styles.instructionsText}>
              • Tarik napas selama 4 detik
            </Text>
            <Text style={styles.instructionsText}>
              • Tahan napas selama 7 detik
            </Text>
            <Text style={styles.instructionsText}>
              • Hembuskan napas selama 8 detik
            </Text>
            <Text style={styles.instructionsNote}>
              Ulangi 10 kali untuk hasil optimal
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
  circleContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.lg,
  },
  circleDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.white,
  },
  phaseLabel: {
    fontSize: TYPOGRAPHY.fontSize['3xl'],
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  phaseTime: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl,
  },
  progressContainer: {
    width: '100%',
    marginBottom: SPACING.xl,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: COLORS.borderLight,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  cycleText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  startButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING['2xl'],
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  startButtonText: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.white,
  },
  pauseButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    backgroundColor: COLORS.warning,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  pauseButtonText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.white,
  },
  stopButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    backgroundColor: COLORS.error,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  stopButtonText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.white,
  },
  instructionsContainer: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    width: '100%',
    ...SHADOWS.sm,
  },
  instructionsTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semiBold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  instructionsText: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    lineHeight: TYPOGRAPHY.lineHeight.relaxed * TYPOGRAPHY.fontSize.base,
  },
  instructionsNote: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textTertiary,
    fontStyle: 'italic',
    marginTop: SPACING.sm,
  },
});

export default BreathingExerciseScreen;
