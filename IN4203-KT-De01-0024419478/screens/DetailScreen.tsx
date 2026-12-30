import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  Linking,
  Share,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SCHOOL_LOCATION, distanceKm, formatVND } from '../data/homestays';
import { areaColors, colors, radius, shadow, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  const insets = useSafeAreaInsets();
  const [liked, setLiked] = useState(false);
  const ctaScale = useRef(new Animated.Value(1)).current;

  const dist = distanceKm(
    SCHOOL_LOCATION.lat,
    SCHOOL_LOCATION.lng,
    homestay.lat,
    homestay.lng
  );
  const areaColor = areaColors[homestay.area] ?? colors.brand;

  const discountPercent =
    homestay.originalPrice && homestay.originalPrice > homestay.price
      ? Math.round(((homestay.originalPrice - homestay.price) / homestay.originalPrice) * 100)
      : 0;

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 112 + insets.bottom }}
      >
        {/* Ảnh bìa tràn viền */}
        <View style={styles.heroWrap}>
          <Image source={homestay.image} style={styles.heroImage} resizeMode="cover" />
          <View style={styles.heroScrimTop} pointerEvents="none" />

          <View style={[styles.floatingNav, { top: insets.top + 10 }]}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={[styles.circleBtn, shadow.soft]}
              accessibilityLabel="Quay lại"
            >
              <Text style={styles.backArrow}>‹</Text>
            </Pressable>

            <Pressable
              onPress={() => setLiked((v) => !v)}
              style={[styles.circleBtn, shadow.soft]}
              accessibilityLabel={liked ? 'Bỏ thích' : 'Yêu thích'}
            >
              <Text style={[styles.heartGlyph, { color: liked ? colors.accent : colors.ink }]}>
                {liked ? '♥' : '♡'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Nội dung chính */}
        <View style={styles.sheet}>
          <View style={styles.badgesRow}>
            <View style={[styles.areaPill, { backgroundColor: areaColor }]}>
              <Text style={styles.areaPillText}>{homestay.area}</Text>
            </View>
            <View style={styles.tagPill}>
              <Text style={styles.tagPillText}>{homestay.tag}</Text>
            </View>
            {discountPercent > 0 ? (
              <View style={styles.salePill}>
                <Text style={styles.salePillText}>Giảm {discountPercent}%</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.title}>{homestay.name}</Text>
          <Text style={styles.address}>{homestay.address}</Text>

          {/* Chỉ số nhanh */}
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>★ {homestay.rating.toFixed(1)}</Text>
              <Text style={styles.statLabel}>{homestay.reviews} đánh giá</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{dist.toFixed(1)} km</Text>
              <Text style={styles.statLabel}>tới Trường ĐH</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{homestay.maxGuests} khách</Text>
              <Text style={styles.statLabel}>Sức chứa tối đa</Text>
            </View>
          </View>

          {/* Mô tả */}
          <View style={styles.block}>
            <Text style={styles.blockTitle}>Giới thiệu không gian</Text>
            <Text style={styles.desc}>{homestay.desc}</Text>
          </View>

          {/* Tiện nghi */}
          <View style={styles.block}>
            <Text style={styles.blockTitle}>Tiện nghi nổi bật</Text>
            <View style={styles.amenityGrid}>
              {homestay.amenities.map((amenity) => (
                <View key={amenity} style={styles.amenityChip}>
                  <Text style={styles.amenityCheck}>✓</Text>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Chủ nhà */}
          <View style={[styles.hostCard, shadow.soft]}>
            <View style={styles.hostAvatar}>
              <Text style={styles.hostAvatarText}>{homestay.hostName.charAt(0)}</Text>
            </View>
            <View style={styles.hostInfo}>
              <Text style={styles.hostRole}>Chủ nhà thân thiện</Text>
              <Text style={styles.hostName}>{homestay.hostName}</Text>
              <Text style={styles.hostNote}>Hỗ trợ nhận phòng nhanh tại {homestay.area}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: space.sm, marginTop: space.md }}>
            {[
              {
                label: 'Chỉ đường',
                run: () =>
                  Linking.openURL(
                    `https://www.google.com/maps/dir/?api=1&origin=${SCHOOL_LOCATION.lat},${SCHOOL_LOCATION.lng}&destination=${homestay.lat},${homestay.lng}`
                  ),
              },
              {
                label: '↗ Chia sẻ',
                run: () =>
                  Share.share({
                    message: `${homestay.name} (${homestay.area}): ${formatVND(homestay.price)} / đêm`,
                  }).catch(() => {}),
              },
            ].map((a) => (
              <Pressable
                key={a.label}
                onPress={a.run}
                style={{ flex: 1, alignItems: 'center', padding: space.md, borderRadius: radius.pill, backgroundColor: colors.soft }}
              >
                <Text style={{ color: colors.ink, fontWeight: '800' }}>{a.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Thanh đặt phòng dính đáy */}
      <View style={[styles.bottomBar, shadow.floating, { paddingBottom: Math.max(insets.bottom, 14) }]}>
        <View>
          {homestay.originalPrice ? (
            <Text style={styles.oldPrice}>{formatVND(homestay.originalPrice)}</Text>
          ) : null}
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatVND(homestay.price)}</Text>
            <Text style={styles.unit}> / đêm</Text>
          </View>
        </View>

        <Animated.View style={{ transform: [{ scale: ctaScale }] }}>
          <Pressable
            style={styles.bookBtn}
            onPressIn={() =>
              Animated.spring(ctaScale, { toValue: 0.96, useNativeDriver: true }).start()
            }
            onPressOut={() =>
              Animated.spring(ctaScale, { toValue: 1, useNativeDriver: true }).start()
            }
            onPress={() => navigation.navigate('Booking', { homestay })}
          >
            <Text style={styles.bookBtnText}>Đặt phòng ngay</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  heroWrap: {
    width: '100%',
    height: 310,
    position: 'relative',
    backgroundColor: colors.brandDark,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroScrimTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 110,
    backgroundColor: 'rgba(0,0,0,0.22)',
  },
  floatingNav: {
    position: 'absolute',
    left: space.md,
    right: space.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 30,
    lineHeight: 32,
    color: colors.ink,
    marginTop: -2,
    marginRight: 2,
  },
  heartGlyph: {
    fontSize: 20,
    lineHeight: 22,
  },
  sheet: {
    marginTop: -28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.bg,
    paddingHorizontal: space.md,
    paddingTop: space.lg,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  areaPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  areaPillText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  tagPill: {
    backgroundColor: colors.soft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  tagPillText: {
    color: colors.brandDark,
    fontSize: 12,
    fontWeight: '700',
  },
  salePill: {
    backgroundColor: colors.accentSoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  salePillText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.3,
  },
  address: {
    fontSize: 14,
    color: colors.mute,
    marginTop: 4,
    fontWeight: '500',
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginTop: space.md,
    borderWidth: 1,
    borderColor: '#E3EFEA',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
  },
  statLabel: {
    fontSize: 11,
    color: colors.mute,
    marginTop: 2,
    fontWeight: '500',
  },
  block: {
    marginTop: space.lg,
  },
  blockTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 10,
  },
  desc: {
    fontSize: 15,
    lineHeight: 23,
    color: colors.inkSoft,
  },
  amenityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  amenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#DDEAE4',
    gap: 6,
  },
  amenityCheck: {
    color: colors.brand,
    fontSize: 13,
    fontWeight: '900',
  },
  amenityText: {
    color: colors.inkSoft,
    fontSize: 13,
    fontWeight: '600',
  },
  hostCard: {
    marginTop: space.lg,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E3EFEA',
  },
  hostAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  hostAvatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '800',
  },
  hostInfo: {
    flex: 1,
  },
  hostRole: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  hostName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
    marginTop: 2,
  },
  hostNote: {
    fontSize: 13,
    color: colors.mute,
    marginTop: 2,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.card,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: space.md,
    paddingTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E1ECE7',
  },
  oldPrice: {
    fontSize: 12,
    color: colors.mute,
    textDecorationLine: 'line-through',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.brand,
  },
  unit: {
    fontSize: 13,
    color: colors.mute,
    fontWeight: '500',
  },
  bookBtn: {
    backgroundColor: colors.accent,
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: radius.pill,
  },
  bookBtnText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
