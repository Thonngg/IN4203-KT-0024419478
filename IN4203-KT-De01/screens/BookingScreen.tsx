import React, { useMemo, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { formatVND } from '../data/homestays';
import { areaColors, colors, radius, shadow, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  const insets = useSafeAreaInsets();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const areaColor = areaColors[homestay.area] ?? colors.brand;
  const roomTotal = homestay.price * nights;
  const [breakfast, setBreakfast] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [done, setDone] = useState(false);
  const discount = coupon.trim().toUpperCase() === 'SEN10' ? Math.round(roomTotal * 0.1) : 0;
  const grandTotal = roomTotal - discount;

  const bookingCode = useMemo(() => {
    const suffix = (homestay.id.charCodeAt(0) * 137 + nights * 29 + guests * 13) % 9000 + 1000;
    return `DT-${suffix}`;
  }, [homestay.id, nights, guests]);

  const handleConfirm = () => {
    if (!fullName.trim()) {
      setError('Vui lòng nhập họ và tên khách lưu trú.');
      return;
    }
    if (!/^0\d{9}$/.test(phone.replace(/\s/g, ''))) {
      setError('Vui lòng nhập số điện thoại gồm 10 chữ số, bắt đầu bằng 0.');
      return;
    }
    setError('');
    setShowConfirm(true);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: space.md,
          paddingBottom: space.xl + insets.bottom,
        }}
      >
        {/* Tóm tắt homestay */}
        <View style={[styles.summaryCard, shadow.card]}>
          <Image source={homestay.image} style={styles.thumb} resizeMode="cover" />
          <View style={styles.summaryInfo}>
            <View style={[styles.areaBadge, { backgroundColor: areaColor }]}>
              <Text style={styles.areaBadgeText}>{homestay.area}</Text>
            </View>
            <Text style={styles.homestayName} numberOfLines={1}>
              {homestay.name}
            </Text>
            <Text style={styles.ratingText}>
              ★ {homestay.rating.toFixed(1)} · {homestay.reviews} đánh giá
            </Text>
            <Text style={styles.rateText}>
              {formatVND(homestay.price)}
              <Text style={styles.rateUnit}> / đêm</Text>
            </Text>
          </View>
        </View>

        {/* Chọn số đêm & số khách */}
        <View style={[styles.card, shadow.soft]}>
          <Text style={styles.cardTitle}>Thời gian & số khách</Text>

          <View style={styles.stepperRow}>
            <View>
              <Text style={styles.stepperLabel}>Số đêm lưu trú</Text>
              <Text style={styles.stepperSub}>Tối đa 30 đêm mỗi lần đặt</Text>
            </View>
            <View style={styles.stepperControl}>
              <Pressable
                style={[styles.stepBtn, nights <= 1 && styles.stepBtnDisabled]}
                disabled={nights <= 1}
                onPress={() => setNights((n) => Math.max(1, n - 1))}
              >
                <Text style={styles.stepBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepValue}>{nights}</Text>
              <Pressable
                style={[styles.stepBtn, nights >= 30 && styles.stepBtnDisabled]}
                disabled={nights >= 30}
                onPress={() => setNights((n) => Math.min(30, n + 1))}
              >
                <Text style={styles.stepBtnText}>+</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.stepperRow}>
            <View>
              <Text style={styles.stepperLabel}>Số lượng khách</Text>
              <Text style={styles.stepperSub}>Tối đa {homestay.maxGuests} khách</Text>
            </View>
            <View style={styles.stepperControl}>
              <Pressable
                style={[styles.stepBtn, guests <= 1 && styles.stepBtnDisabled]}
                disabled={guests <= 1}
                onPress={() => setGuests((g) => Math.max(1, g - 1))}
              >
                <Text style={styles.stepBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepValue}>{guests}</Text>
              <Pressable
                style={[styles.stepBtn, guests >= homestay.maxGuests && styles.stepBtnDisabled]}
                disabled={guests >= homestay.maxGuests}
                onPress={() => setGuests((g) => Math.min(homestay.maxGuests, g + 1))}
              >
                <Text style={styles.stepBtnText}>+</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Thông tin khách hàng */}
        <View style={[styles.card, shadow.soft]}>
          <Text style={styles.cardTitle}>Thông tin người đặt</Text>

          <Text style={styles.inputLabel}>Họ và tên</Text>
          <TextInput
            value={fullName}
            onChangeText={(text) => {
              setFullName(text);
              if (error) setError('');
            }}
            placeholder="Ví dụ: Nguyễn Văn An"
            placeholderTextColor={colors.mute}
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Số điện thoại</Text>
          <TextInput
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              if (error) setError('');
            }}
            placeholder="Ví dụ: 0901 234 567"
            placeholderTextColor={colors.mute}
            keyboardType="phone-pad"
            style={styles.input}
          />

          <View style={styles.billRow}>
            <Text style={styles.inputLabel}>Có ăn sáng</Text>
            <Switch value={breakfast} onValueChange={setBreakfast} trackColor={{ true: colors.brand }} />
          </View>

          <Text style={styles.inputLabel}>Ghi chú thêm (không bắt buộc)</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Ví dụ: Nhận phòng lúc 14h, cần thêm gối..."
            placeholderTextColor={colors.mute}
            multiline
            numberOfLines={3}
            style={[styles.input, styles.textArea]}
          />

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
        </View>

        {/* Chi tiết chi phí */}
        <View style={[styles.card, shadow.soft]}>
          <Text style={styles.cardTitle}>Chi tiết thanh toán</Text>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>
              {formatVND(homestay.price)} × {nights} đêm
            </Text>
            <Text style={styles.billValue}>{formatVND(roomTotal)}</Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Phí dịch vụ</Text>
            <Text style={styles.freeText}>Miễn phí</Text>
          </View>

          <TextInput
            value={coupon}
            onChangeText={setCoupon}
            placeholder="Mã giảm giá"
            placeholderTextColor={colors.mute}
            autoCapitalize="characters"
            style={styles.input}
          />
          {discount > 0 ? <Text style={styles.freeText}>Giảm: -{formatVND(discount)}</Text> : null}

          <View style={styles.divider} />

          <View style={styles.billRow}>
            <Text style={styles.totalLabel}>Tổng cộng</Text>
            <Text style={styles.totalValue}>{formatVND(grandTotal)}</Text>
          </View>
        </View>

        <Pressable style={[styles.submitBtn, shadow.floating]} onPress={handleConfirm}>
          <Text style={styles.submitBtnText}>Xác nhận đặt phòng</Text>
        </Pressable>
      </ScrollView>

      {/* Modal xác nhận thành công */}
      <Modal
        visible={showConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => (done ? navigation.popToTop() : setShowConfirm(false))}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, shadow.floating]}>
            <View style={styles.successCircle}>
              <Text style={styles.successCheck}>✓</Text>
            </View>

            <Text style={styles.modalTitle}>{done ? 'Đặt phòng thành công!' : 'Xác nhận đặt phòng'}</Text>
            <Text style={styles.modalSub}>
              <Text style={styles.boldText}>{fullName.trim()}</Text> ·{' '}
              <Text style={styles.boldText}>{homestay.name}</Text> · Ăn sáng: {breakfast ? 'Có' : 'Không'}
            </Text>

            <View style={styles.receiptBox}>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Mã đặt phòng</Text>
                <Text style={styles.receiptCode}>{bookingCode}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Số đêm / khách</Text>
                <Text style={styles.receiptValue}>
                  {nights} đêm · {guests} khách
                </Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Số điện thoại</Text>
                <Text style={styles.receiptValue}>{phone.trim()}</Text>
              </View>
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Tổng thanh toán</Text>
                <Text style={styles.receiptTotal}>{formatVND(grandTotal)}</Text>
              </View>
            </View>

            <Pressable
              style={styles.modalBtn}
              onPress={() => {
                if (!done) return setDone(true);
                setShowConfirm(false);
                navigation.popToTop();
              }}
            >
              <Text style={styles.modalBtnText}>{done ? 'Về trang chủ' : 'Đồng ý'}</Text>
            </Pressable>
            {!done && (
              <Pressable onPress={() => setShowConfirm(false)} style={{ padding: space.md }}>
                <Text style={styles.boldText}>Huỷ</Text>
              </Pressable>
            )}
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 12,
    marginBottom: space.md,
    borderWidth: 1,
    borderColor: '#E3EFEA',
    alignItems: 'center',
  },
  thumb: {
    width: 96,
    height: 92,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  summaryInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  areaBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radius.pill,
    marginBottom: 4,
  },
  areaBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  homestayName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  ratingText: {
    fontSize: 12,
    color: colors.mute,
    marginTop: 2,
    fontWeight: '600',
  },
  rateText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.brand,
    marginTop: 4,
  },
  rateUnit: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.mute,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    marginBottom: space.md,
    borderWidth: 1,
    borderColor: '#E3EFEA',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 14,
  },
  stepperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepperLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  stepperSub: {
    fontSize: 12,
    color: colors.mute,
    marginTop: 2,
  },
  stepperControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#CBE0D8',
  },
  stepBtnDisabled: {
    opacity: 0.4,
  },
  stepBtnText: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.brandDark,
    lineHeight: 22,
  },
  stepValue: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
    minWidth: 22,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#EAF2EE',
    marginVertical: 14,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.inkSoft,
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    backgroundColor: '#F5FAF8',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.ink,
    marginBottom: 10,
  },
  textArea: {
    height: 82,
    textAlignVertical: 'top',
  },
  errorBox: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginTop: 4,
  },
  errorText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  billLabel: {
    fontSize: 14,
    color: colors.inkSoft,
  },
  billValue: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
  freeText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.brand,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.accent,
  },
  submitBtn: {
    backgroundColor: colors.brand,
    paddingVertical: 16,
    borderRadius: radius.pill,
    alignItems: 'center',
    marginTop: 4,
  },
  submitBtnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10, 32, 26, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: space.lg,
  },
  modalCard: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: space.lg,
    alignItems: 'center',
  },
  successCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: colors.brand,
  },
  successCheck: {
    fontSize: 32,
    fontWeight: '900',
    color: colors.brand,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 8,
  },
  modalSub: {
    fontSize: 14,
    color: colors.mute,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  boldText: {
    fontWeight: '800',
    color: colors.ink,
  },
  receiptBox: {
    width: '100%',
    backgroundColor: '#F3F9F6',
    borderRadius: radius.md,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
    marginBottom: 18,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptLabel: {
    fontSize: 13,
    color: colors.mute,
  },
  receiptCode: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.brand,
  },
  receiptValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  receiptTotal: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.accent,
  },
  modalBtn: {
    width: '100%',
    backgroundColor: colors.brand,
    paddingVertical: 14,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  modalBtnText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
