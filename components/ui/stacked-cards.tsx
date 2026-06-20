import { useEffect } from 'react';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  SharedValue,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { DestinationCard } from './destination-card';

const DESTINATIONS = [
  {
    imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    city: 'Tokyo',
    country: 'Japan',
    tag: 'Neon & Shrines',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80',
    city: 'Paris',
    country: 'France',
    tag: 'Art & Romance',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    city: 'Santorini',
    country: 'Greece',
    tag: 'Sea & Sunsets',
  },
];

const FAN_ROTATE = [9, 4, -2];
const FAN_SCALE = [0.9, 0.95, 1];
const SWIPE_THRESHOLD = 100;

type CardProps = {
  dest: (typeof DESTINATIONS)[0];
  index: number;
  topIndex: SharedValue<number>;
  swipeX: SharedValue<number>;
  swipeOpacity: SharedValue<number>;
};

function AnimatedCard({ dest, index, topIndex, swipeX, swipeOpacity }: CardProps) {
  const animStyle = useAnimatedStyle(() => {
    const pos = (index - topIndex.value + 3) % 3;
    const isTop = pos === 2;
    return {
      transform: [
        { rotate: `${FAN_ROTATE[pos]}deg` },
        { scale: FAN_SCALE[pos] },
        { translateX: isTop ? swipeX.value : 0 },
      ],
      opacity: isTop ? swipeOpacity.value : 1,
      zIndex: pos,
    };
  });

  return (
    <Animated.View style={[{ position: 'absolute' }, animStyle]}>
      <DestinationCard
        imageUrl={dest.imageUrl}
        city={dest.city}
        country={dest.country}
        tag={dest.tag}
      />
    </Animated.View>
  );
}

export function StackedCards() {
  const topIndex = useSharedValue(2);
  const swipeX = useSharedValue(0);
  const swipeOpacity = useSharedValue(1);

  function advanceCard() {
    'worklet';
    const direction = swipeX.value >= 0 ? 1 : -1;
    swipeX.value = withTiming(direction * 420, { duration: 300 }, (done) => {
      if (done) {
        swipeOpacity.value = 0;
        topIndex.value = (topIndex.value + 1) % 3;
        swipeX.value = 0;
        swipeOpacity.value = withSpring(1, { damping: 14, stiffness: 120 });
      }
    });
  }

  // Auto-play timer — runs every 2.5s
  useEffect(() => {
    const id = setInterval(() => {
      swipeX.value = withTiming(-420, { duration: 380 }, (done) => {
        if (done) {
          swipeOpacity.value = 0;
          topIndex.value = (topIndex.value + 1) % 3;
          swipeX.value = 0;
          swipeOpacity.value = withSpring(1, { damping: 14, stiffness: 120 });
        }
      });
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      swipeX.value = e.translationX;
      swipeOpacity.value = Math.max(0.3, 1 - Math.abs(e.translationX) / 300);
    })
    .onEnd((e) => {
      if (Math.abs(e.translationX) > SWIPE_THRESHOLD) {
        advanceCard();
      } else {
        // snap back
        swipeX.value = withSpring(0, { damping: 15, stiffness: 150 });
        swipeOpacity.value = withSpring(1);
      }
    });

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={{ width: 320, height: 400, alignItems: 'center', justifyContent: 'center' }}>
        {DESTINATIONS.map((dest, i) => (
          <AnimatedCard
            key={dest.city}
            dest={dest}
            index={i}
            topIndex={topIndex}
            swipeX={swipeX}
            swipeOpacity={swipeOpacity}
          />
        ))}
      </Animated.View>
    </GestureDetector>
  );
}
