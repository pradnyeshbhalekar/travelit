import { Image } from 'expo-image';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

type Props = {
  imageUrl: string;
  city: string;
  country: string;
  tag: string;
  style?: ViewStyle;
};

export function DestinationCard({ imageUrl, city, country, tag, style }: Props) {
  return (
    <View style={[styles.card, style]}>
      <Image
        source={{ uri: imageUrl }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        cachePolicy="memory-disk"
      />
      {/* dark overlay for text legibility */}
      <View style={styles.gradient} />
      <View style={styles.labels}>
        <View>
          <Text style={styles.city}>{city}</Text>
          <Text style={styles.country}>{country}</Text>
        </View>
        <Text style={styles.tag}>{tag}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 300,
    height: 340,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#222',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 160,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  labels: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  city: {
    color: '#FFFFFF',
    fontSize: 28,
    fontStyle: 'italic',
    fontWeight: '600',
    fontFamily: 'serif',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  country: {
    color: '#FFFFFF',
    fontSize: 11,
    fontFamily: 'monospace',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    opacity: 0.9,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  tag: {
    color: '#FFFFFF',
    fontSize: 9,
    fontFamily: 'monospace',
    letterSpacing: 2,
    textTransform: 'uppercase',
    opacity: 0.85,
    textAlign: 'right',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
