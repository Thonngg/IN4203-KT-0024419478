import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, radius, shadow, space } from '../theme';
import type { PromoSlide } from '../types';

const SLIDE_DURATION = 3500;
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - space.md * 2;
const CARD_HEIGHT = 196;

interface PromoCarouselProps {
  slides: PromoSlide[];
  onPressSlide: (slide: PromoSlide) => void;
}

export default function PromoCarousel({ slides, onPressSlide }: PromoCarouselProps) {
  const flatListRef = useRef<FlatList<PromoSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const progress = useRef(new Animated.Value(0)).current;
  const isManualRef = useRef(false);

  const startProgress = useCallback(
    (index: number) => {
      progress.stopAnimation();
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: SLIDE_DURATION,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (!finished || isManualRef.current) return;
        const nextIndex = (index + 1) % slides.length;
        flatListRef.current?.scrollToOffset({
          offset: nextIndex * CARD_WIDTH,
          animated: true,
        });
        setActiveIndex(nextIndex);
      });
    },
    [progress, slides.length]
  );

  useEffect(() => {
    isManualRef.current = false;
    startProgress(activeIndex);
    return () => {
      progress.stopAnimation();
    };
  }, [activeIndex, startProgress, progress]);

  const handleScrollBeginDrag = () => {
    isManualRef.current = true;
    progress.stopAnimation();
  };

  const handleMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const newIndex = Math.max(0, Math.min(slides.length - 1, Math.round(offsetX / CARD_WIDTH)));
    isManualRef.current = false;
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    } else {
      startProgress(newIndex);
    }
  };

  const handlePressDot = (index: number) => {
    if (index === activeIndex) return;
    isManualRef.current = false;
    flatListRef.current?.scrollToOffset({
      offset: index * CARD_WIDTH,
      animated: true,
    });
    setActiveIndex(index);
  };

  return (
    <View style={styles.wrapper}>
      <View style={[styles.carouselContainer, shadow.card]}>
        <FlatList
          ref={flatListRef}
          data={slides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          snapToInterval={CARD_WIDTH}
          decelerationRate="fast"
          onScrollBeginDrag={handleScrollBeginDrag}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          getItemLayout={(_, index) => ({
            length: CARD_WIDTH,
            offset: CARD_WIDTH * index,
            index,
          })}
          renderItem={({ item }) => (
            <Pressable
              style={styles.slide}
              onPress={() => onPressSlide(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.badge} - ${item.title}`}
            >
              <Image source={item.image} style={styles.image} resizeMode="cover" />

              {/* Lớp phủ mờ dần chỉ ở nửa trái để chữ nổi bật mà không làm nhạt chủ thể bên phải */}
              <View style={styles.scrimLayer1} pointerEvents="none" />
              <View style={styles.scrimLayer2} pointerEvents="none" />
              <View style={styles.scrimLayer3} pointerEvents="none" />

              <View style={styles.content}>
                <View style={[styles.badge, { backgroundColor: item.accentColor }]}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>

                <Text style={styles.title} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.subtitle} numberOfLines={2}>
                  {item.subtitle}
                </Text>

                <View style={styles.ctaPill}>
                  <Text style={styles.ctaText}>{item.cta}</Text>
                  <Text style={styles.ctaArrow}>→</Text>
                </View>
              </View>
            </Pressable>
          )}
        />
      </View>

      {/* Thanh chấm tiến trình đồng bộ với đồng hồ chuyển slide (useNativeDriver: true) */}
      <View style={styles.dotsRow}>
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Pressable
              key={slide.id}
              onPress={() => handlePressDot(idx)}
              hitSlop={8}
              style={[styles.dotTrack, isActive ? styles.dotTrackActive : styles.dotTrackInactive]}
            >
              {isActive ? (
                <Animated.View
                  style={[
                    styles.dotFill,
                    {
                      backgroundColor: colors.accent,
                      transform: [
                        {
                          translateX: progress.interpolate({
                            inputRange: [0, 1],
                            outputRange: [-18, 0],
                          }),
                        },
                        {
                          scaleX: progress.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.001, 1],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: space.md,
    marginBottom: space.sm,
  },
  carouselContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: radius.card,
    overflow: 'hidden',
    backgroundColor: colors.brandDark,
    alignSelf: 'center',
  },
  slide: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  scrimLayer1: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '58%',
    backgroundColor: 'rgba(10, 34, 28, 0.28)',
  },
  scrimLayer2: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '46%',
    backgroundColor: 'rgba(10, 34, 28, 0.34)',
  },
  scrimLayer3: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '34%',
    backgroundColor: 'rgba(10, 34, 28, 0.28)',
  },
  content: {
    position: 'absolute',
    left: space.md,
    top: space.md,
    bottom: space.md,
    width: '62%',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  title: {
    color: colors.white,
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 25,
    marginTop: 2,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  ctaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    gap: 4,
  },
  ctaText: {
    color: colors.brandDark,
    fontSize: 12,
    fontWeight: '700',
  },
  ctaArrow: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  dotTrack: {
    height: 6,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  dotTrackActive: {
    width: 36,
    backgroundColor: colors.border,
  },
  dotTrackInactive: {
    width: 8,
    backgroundColor: '#BCD1C8',
  },
  dotFill: {
    width: 36,
    height: 6,
    borderRadius: radius.pill,
  },
});
