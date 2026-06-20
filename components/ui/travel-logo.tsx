import { Text, View } from 'react-native';

export function TravelLogo() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
      <Text
        style={{
          fontSize: 32,
          fontWeight: '800',
          color: '#1A1A1A',
          letterSpacing: -0.5,
        }}>
        Travel
      </Text>
      <Text
        style={{
          fontSize: 32,
          fontWeight: '800',
          color: '#F07B2A',
          letterSpacing: -0.5,
        }}>
        IT
      </Text>
    </View>
  );
}
