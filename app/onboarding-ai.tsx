import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import Animated, {
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/ui/primary-button';
import { TravelColors, Fonts } from '@/constants/theme';

const PROMPT = 'A 3-day relaxing trip to Bali...';

const ITINERARY = [
  { day: 'DAY 1', title: 'Arrival & Ubud Monkey Forest' },
  { day: 'DAY 2', title: 'Tegallalang Rice Terraces' },
  { day: 'DAY 3', title: 'Sunset at Uluwatu Temple' },
];

function TypewriterText({ text, onDone }: { text: string; onDone: () => void }) {
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1));
        indexRef.current += 1;
      } else {
        clearInterval(interval);
        onDone();
      }
    }, 45);
    return () => clearInterval(interval);
  }, [text]);

  return <Text style={styles.promptText}>{displayed}</Text>;
}

function ItineraryCard({ day, title, delayMs }: { day: string; title: string; delayMs: number }) {
  const scale = useSharedValue(0.7);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      scale.value = withSpring(1, { damping: 12, stiffness: 180 });
      opacity.value = withTiming(1, { duration: 250 });
    }, delayMs);
    return () => clearTimeout(timer);
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.card, animStyle]}>
      <View style={styles.cardAccent} />
      <View style={styles.cardContent}>
        <Text style={styles.cardDay}>{day}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
    </Animated.View>
  );
}

export default function OnboardingAIScreen() {
  const router = useRouter();
  const [typingDone, setTypingDone] = useState(false);
  const shimmerOpacity = useSharedValue(0.4);

  useEffect(() => {
    shimmerOpacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 600 }),
        withTiming(0.4, { duration: 600 })
      ),
      -1,
      true
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({ opacity: shimmerOpacity.value }));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
          <Text style={styles.headline}>AI-Powered Itineraries in Seconds</Text>
          <Text style={styles.subheadline}>
            Watch how TravelIT creates your{'\n'}perfect trip in real-time
          </Text>
        </Animated.View>

        {/* Demo area */}
        <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.demoArea}>
          {/* Prompt bubble */}
          <View style={styles.promptBubble}>
            <Text style={styles.sparkIcon}>✦</Text>
            <TypewriterText text={PROMPT} onDone={() => setTypingDone(true)} />
          </View>

          {/* Itinerary cards — shimmer placeholders until typing done, then pop in */}
          <View style={styles.cardsContainer}>
            {!typingDone ? (
              <>
                {ITINERARY.map((_, i) => (
                  <Animated.View key={i} style={[styles.skeletonCard, shimmerStyle]} />
                ))}
              </>
            ) : (
              <>
                {ITINERARY.map((item, i) => (
                  <ItineraryCard
                    key={i}
                    day={item.day}
                    title={item.title}
                    delayMs={i * 180}
                  />
                ))}
              </>
            )}
          </View>
        </Animated.View>

        {/* CTA */}
        <Animated.View entering={FadeInUp.delay(500).springify()} style={styles.buttonSection}>
          <PrimaryButton
            label="Continue →"
            onPress={() => router.replace('/(tabs)')}
            style={styles.button}
          />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TravelColors.background,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headline: {
    fontSize: 22,
    fontWeight: '800',
    color: TravelColors.textDark,
    textAlign: 'center',
    marginBottom: 8,
  },
  subheadline: {
    fontSize: 15,
    color: TravelColors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  demoArea: {
    flex: 1,
    gap: 16,
  },
  promptBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  sparkIcon: {
    fontSize: 18,
    color: TravelColors.primary,
  },
  promptText: {
    fontSize: 16,
    color: TravelColors.textDark,
    fontFamily: Fonts?.ios?.sans ?? 'system-ui',
    flex: 1,
  },
  cardsContainer: {
    gap: 12,
  },
  skeletonCard: {
    height: 80,
    borderRadius: 16,
    backgroundColor: '#E0D6CC',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardAccent: {
    width: 4,
    backgroundColor: TravelColors.primary,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  cardContent: {
    padding: 16,
    flex: 1,
  },
  cardDay: {
    fontSize: 11,
    fontWeight: '700',
    color: TravelColors.primary,
    letterSpacing: 1.2,
    marginBottom: 4,
    fontFamily: Fonts?.ios?.mono ?? 'monospace',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: TravelColors.textDark,
  },
  buttonSection: {
    marginTop: 'auto',
    paddingTop: 16,
  },
  button: {
    width: '100%',
    shadowColor: TravelColors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
});
