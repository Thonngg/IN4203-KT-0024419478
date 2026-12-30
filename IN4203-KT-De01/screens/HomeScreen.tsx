import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import PromoCarousel from '../components/PromoCarousel';
import { Deal, Snackbar } from '../components/Extras';
import { fetchHomestays } from '../services/api';
import {
  AREAS,
  PROMO_SLIDES,
  SCHOOL_LOCATION,
  distanceKm,
} from '../data/homestays';
import { areaColors, colors, radius, shadow, space } from '../theme';
import type { Homestay, PromoSlide, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type SortMode = 'default' | 'near' | 'cheap';

export default function HomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('Tất cả');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [lastId, setLastId] = useState('');

  useEffect(() => {
    fetchHomestays().then(setHomestays).finally(() => setLoading(false));
  }, []);

  const refresh = () => {
    setRefreshing(true);
    fetchHomestays().then(setHomestays).finally(() => setRefreshing(false));
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handlePressSlide = (slide: PromoSlide) => {
    if (slide.targetArea) {
      setSelectedArea(slide.targetArea);
      setSortMode('default');
    }
  };

  const enrichedList = useMemo(() => {
    const q = query.trim().toLowerCase();

    const withDist = homestays.map((h) => ({
      ...h,
      distance: distanceKm(SCHOOL_LOCATION.lat, SCHOOL_LOCATION.lng, h.lat, h.lng),
    }));

    const filtered = withDist.filter((h) => {
      const matchArea = selectedArea === 'Tất cả' || h.area === selectedArea;
      const matchQuery =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.area.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q);
      return matchArea && matchQuery && (!onlyFavorites || favorites.includes(h.id));
    });

    if (sortMode === 'near') {
      return [...filtered].sort((a, b) => a.distance - b.distance);
    }
    if (sortMode === 'cheap') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    return filtered;
  }, [homestays, query, selectedArea, sortMode, onlyFavorites, favorites]);

  const sortOptions: { key: SortMode; label: string }[] = [
    { key: 'default', label: 'Mặc định' },
    { key: 'near', label: 'Gần Trường' },
    { key: 'cheap', label: 'Giá rẻ' },
  ];

  const renderHeader = () => (
    <View>
      {/* Header thương hiệu Đồng Tháp */}
      <View style={[styles.heroHeader, { paddingTop: space.md }]}>
        <View style={styles.headerTopRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.greetingTag}>ĐỒNG THÁP HOMESTAY</Text>
            <Text style={styles.heroTitle}>Tìm chốn nghỉ bình yên</Text>
            <Text style={styles.heroSubtitle}>Mùa sen nở rộ · Làng hoa Sa Đéc</Text>
          </View>

          <View style={styles.favCounter}>
            <Text style={styles.favHeart}>♥</Text>
            <Text style={styles.favCountText}>{favorites.length}</Text>
          </View>
        </View>
      </View>

      {/* Thanh tìm kiếm nổi */}
      <View style={[styles.searchBox, shadow.card]}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm tên homestay, khu vực..."
          placeholderTextColor={colors.mute}
          style={styles.searchInput}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>✕</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Carousel quảng cáo sống động */}
      <PromoCarousel slides={PROMO_SLIDES} onPressSlide={handlePressSlide} />

      {/* Bộ lọc khu vực */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Khu vực nổi bật</Text>
        {selectedArea !== 'Tất cả' ? (
          <Pressable onPress={() => setSelectedArea('Tất cả')} hitSlop={6}>
            <Text style={styles.resetLink}>Xem tất cả</Text>
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.areaRow}
      >
        {AREAS.map((area) => {
          const active = selectedArea === area;
          const dotColor = areaColors[area] ?? colors.brand;
          return (
            <Pressable
              key={area}
              onPress={() => setSelectedArea(area)}
              style={[
                styles.areaChip,
                shadow.soft,
                active && { backgroundColor: dotColor, borderColor: dotColor },
              ]}
            >
              {area !== 'Tất cả' ? (
                <View
                  style={[
                    styles.areaDot,
                    { backgroundColor: active ? colors.white : dotColor },
                  ]}
                />
              ) : null}
              <Text style={[styles.areaChipText, active && styles.areaChipTextActive]}>
                {area}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Thanh sắp xếp (Mặc định / Gần Trường / Giá rẻ) */}
      <View style={styles.sortSection}>
        <View style={styles.sortHeader}>
          <Text style={styles.sectionTitle}>
            Danh sách homestay{' '}
            <Text style={styles.resultCount}>({enrichedList.length})</Text>
          </Text>
        </View>

        <View style={styles.sortRow}>
          {sortOptions.map((opt) => {
            const active = sortMode === opt.key;
            return (
              <Pressable
                key={opt.key}
                onPress={() => setSortMode(opt.key)}
                style={[styles.sortChip, active && styles.sortChipActive]}
              >
                <Text style={[styles.sortChipText, active && styles.sortChipTextActive]}>
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
          <Pressable
            onPress={() => setOnlyFavorites((v) => !v)}
            style={[styles.sortChip, onlyFavorites && styles.sortChipActive]}
          >
            <Text style={[styles.sortChipText, onlyFavorites && styles.sortChipTextActive]}>♥ Đã thích</Text>
          </Pressable>
        </View>
        <Text style={{ color: colors.mute, marginTop: 8 }}>Nhấn giữ thẻ để yêu thích.</Text>
      </View>
      <View style={{ marginHorizontal: space.md, marginBottom: space.md }}>
        <Deal />
      </View>
    </View>
  );

  if (loading) {
    return <ActivityIndicator style={styles.screen} size="large" color={colors.brand} />;
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={enrichedList}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader()}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} colors={[colors.brand]} />}
        contentContainerStyle={{ paddingBottom: insets.bottom + space.lg }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            distance={item.distance}
            showDistance={sortMode === 'near'}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={toggleFavorite}
            onLongPress={() => {
              toggleFavorite(item.id);
              setLastId(item.id);
            }}
            onPress={() => navigation.navigate('Detail', { homestay: item })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>🌿</Text>
            <Text style={styles.emptyTitle}>Chưa tìm thấy homestay phù hợp</Text>
            <Text style={styles.emptySub}>
              Thử đổi từ khóa tìm kiếm hoặc chọn lại khu vực khác nhé.
            </Text>
            <Pressable
              style={styles.emptyBtn}
              onPress={() => {
                setQuery('');
                setSelectedArea('Tất cả');
                setSortMode('default');
              }}
            >
              <Text style={styles.emptyBtnText}>Xóa bộ lọc</Text>
            </Pressable>
          </View>
        }
      />
      {lastId !== '' && (
        <Snackbar
          text={favorites.includes(lastId) ? 'Đã thêm vào yêu thích' : 'Đã bỏ yêu thích'}
          onUndo={() => {
            toggleFavorite(lastId);
            setLastId('');
          }}
          onHide={() => setLastId('')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  heroHeader: {
    backgroundColor: colors.brand,
    paddingHorizontal: space.md,
    paddingBottom: 42,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  brandBlock: {
    flex: 1,
    paddingRight: space.sm,
  },
  greetingTag: {
    color: '#A7DFCE',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  heroTitle: {
    color: colors.white,
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 13,
    marginTop: 4,
    fontWeight: '500',
  },
  favCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    gap: 5,
    marginTop: 4,
  },
  favHeart: {
    color: '#FF7FA5',
    fontSize: 15,
  },
  favCountText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
  searchBox: {
    marginHorizontal: space.md,
    marginTop: -24,
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
    borderColor: '#E1ECE7',
  },
  searchIcon: {
    fontSize: 22,
    color: colors.brand,
    marginRight: 8,
    marginTop: -2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.ink,
    fontWeight: '500',
  },
  clearBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtnText: {
    color: colors.brand,
    fontSize: 11,
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: space.md,
    marginTop: space.sm,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.ink,
  },
  resultCount: {
    color: colors.mute,
    fontWeight: '600',
    fontSize: 15,
  },
  resetLink: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accent,
  },
  areaRow: {
    paddingHorizontal: space.md,
    gap: 8,
    paddingBottom: 6,
  },
  areaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  areaDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  areaChipText: {
    color: colors.inkSoft,
    fontSize: 13,
    fontWeight: '700',
  },
  areaChipTextActive: {
    color: colors.white,
  },
  sortSection: {
    paddingHorizontal: space.md,
    marginTop: space.md,
    marginBottom: space.sm + 4,
  },
  sortHeader: {
    marginBottom: 10,
  },
  sortRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sortChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.soft,
    borderWidth: 1,
    borderColor: '#CBE0D8',
  },
  sortChipActive: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  sortChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.brandDark,
  },
  sortChipTextActive: {
    color: colors.white,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: space.lg,
  },
  emptyIcon: {
    fontSize: 38,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 14,
    color: colors.mute,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  emptyBtn: {
    backgroundColor: colors.brand,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: radius.pill,
  },
  emptyBtnText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
});
