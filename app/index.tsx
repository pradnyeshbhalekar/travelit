import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/ui/primary-button';
import { StackedCards } from '@/components/ui/stacked-cards';
import { TravelLogo } from '@/components/ui/travel-logo';
import { TravelColors } from '@/constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.logoSection}>
          <TravelLogo />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(250).springify()} style={styles.cardsSection}>
          <StackedCards />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.textSection}>
          <Text style={styles.headline}>Your journey{'\n'}starts here.</Text>
          <Text style={styles.subtitle}>
            Discover breathtaking destinations{'\n'}and plan your next escape{'\n'}effortlessly.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(550).springify()} style={styles.buttonSection}>
          <PrimaryButton
            label="Get Started →"
            onPress={() => router.push('/onboarding-ai')}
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
    paddingTop: 24,
    paddingBottom: 24,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cardsSection: {
    alignItems: 'center',
    marginBottom: 4,
  },
  textSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headline: {
    fontSize: 34,
    fontWeight: '800',
    color: TravelColors.textDark,
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: TravelColors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonSection: {
    marginTop: 'auto',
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
