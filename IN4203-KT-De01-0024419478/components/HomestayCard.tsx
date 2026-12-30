import React, { useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatVND } from '../data/homestays';
import { areaColors, colors, radius, shadow, space } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
  distance?: number;
  showDistance?: boolean;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onPress: () => void;
  onLongPress: () => void;
}

export default function HomestayCard({
  homestay,
  distance,
  showDistance,
  isFavorite,
  onToggleFavorite,
  onPress,
  onLongPress,
}: HomestayCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const heartScale = useRef(new Animated.Value(1)).current;
  const areaColor = areaColors[homestay.area] ?? colors.brand;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 24,
      bounciness: 6,
    }).start();
  };

  const handleHeartPress = () => {
    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1.32,
        useNativeDriver: true,
        speed: 40,
        bounciness: 10,
      }),
      Animated.spring(heartScale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 26,
        bounciness: 8,
      }),
    ]).start();
    onToggleFavorite(homestay.id);
  };

  const discountPercent =
    homestay.originalPrice && homestay.originalPrice > homestay.price
      ? Math.round(((homestay.originalPrice - homestay.price) / homestay.originalPrice) * 100)
      : 0;

  return (
    <Animated.View style={[styles.cardWrap, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.card, shadow.card]}
        accessibilityRole="button"
        accessibilityLabel={`${homestay.name}, khu vực ${homestay.area}, giá ${formatVND(homestay.price)} một đêm`}
      >
        <View style={styles.imageBox}>
          <Image source={homestay.image} style={styles.image} resizeMode="cover" />

          {/* Badge khu vực + giảm giá */}
          <View style={styles.topRow}>
            <View style={styles.badgeCluster}>
              <View style={[styles.areaBadge, { backgroundColor: areaColor }]}>
                <Text style={styles.areaBadgeText}>{homestay.area}</Text>
              </View>
              {discountPercent > 0 ? (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountBadgeText}>-{discountPercent}%</Text>
                </View>
              ) : null}
            </View>

            <Pressable
              onPress={handleHeartPress}
              hitSlop={10}
              style={styles.heartBtn}
              accessibilityLabel={isFavorite ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
            >
              <Animated.Text
                style={[
                  styles.heartIcon,
                  {
                    color: isFavorite ? colors.accent : colors.inkSoft,
                    transform: [{ scale: heartScale }],
                  },
                ]}
              >
                {isFavorite ? '♥' : '♡'}
              </Animated.Text>
            </Pressable>
          </View>

          {/* Rating & Tag ở đáy ảnh */}
          <View style={styles.bottomOverlayRow}>
            <View style={styles.ratingPill}>
              <Text style={styles.starText}>★</Text>
              <Text style={styles.ratingText}>{homestay.rating.toFixed(1)}</Text>
              <Text style={styles.reviewCount}>({homestay.reviews})</Text>
            </View>
            <View style={styles.tagPill}>
              <Text style={styles.tagText}>{homestay.tag}</Text>
            </View>
          </View>
        </View>

        {/* Nội dung thẻ */}
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.name} numberOfLines={1}>
              {homestay.name}
            </Text>
            {distance !== undefined ? (
              <View style={[styles.distChip, showDistance && styles.distChipActive]}>
                <Text style={[styles.distText, showDistance && styles.distTextActive]}>
                  {distance.toFixed(1)} km
                </Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.address} numberOfLines={1}>
            {homestay.address}
          </Text>

          <View style={styles.metaRow}>
            <Text style={styles.metaText} numberOfLines={1}>
              Tối đa {homestay.maxGuests} khách · {homestay.amenities[0]} · {homestay.amenities[1]}
            </Text>
          </View>

          <View style={styles.footer}>
            <View>
              {homestay.originalPrice ? (
                <Text style={styles.originalPrice}>{formatVND(homestay.originalPrice)}</Text>
              ) : null}
              <View style={styles.priceLine}>
                <Text style={styles.price}>{formatVND(homestay.price)}</Text>
                <Text style={styles.perNight}> / đêm</Text>
              </View>
            </View>

            <View style={styles.detailBtn}>
              <Text style={styles.detailBtnText}>Xem phòng</Text>
              <Text style={styles.detailBtnArrow}>›</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrap: {
    marginHorizontal: space.md,
    marginBottom: space.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5EFEA',
  },
  imageBox: {
    width: '100%',
    height: 204,
    position: 'relative',
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  areaBadge: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  areaBadgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  discountBadge: {
    backgroundColor: colors.accent,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  discountBadgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
  },
  heartBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 19,
    lineHeight: 22,
  },
  bottomOverlayRow: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(19, 47, 41, 0.82)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
    gap: 3,
  },
  starText: {
    color: '#FBBF24',
    fontSize: 12,
  },
  ratingText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  reviewCount: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
  },
  tagPill: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  tagText: {
    color: colors.brandDark,
    fontSize: 11,
    fontWeight: '700',
  },
  body: {
    padding: space.md,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
  },
  distChip: {
    backgroundColor: colors.soft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  distChipActive: {
    backgroundColor: colors.brand,
  },
  distText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.brand,
  },
  distTextActive: {
    color: colors.white,
  },
  address: {
    fontSize: 13,
    color: colors.mute,
    marginTop: 4,
  },
  metaRow: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#EEF5F1',
  },
  metaText: {
    fontSize: 12,
    color: colors.inkSoft,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 12,
  },
  originalPrice: {
    fontSize: 12,
    color: colors.mute,
    textDecorationLine: 'line-through',
    marginBottom: 1,
  },
  priceLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.brand,
  },
  perNight: {
    fontSize: 12,
    color: colors.mute,
    fontWeight: '500',
  },
  detailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.brand,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
    gap: 4,
  },
  detailBtnText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  detailBtnArrow: {
    color: colors.white,
    fontSize: 16,
    lineHeight: 17,
    fontWeight: '700',
  },
});
