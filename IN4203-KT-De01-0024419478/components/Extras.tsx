import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, radius, space } from '../theme';

// Tranh phong cảnh vẽ bằng View, có chữ cái đầu của homestay
export function Scene({ letter, color, style, size = 30 }: { letter: string; color: string; style?: ViewStyle; size?: number }) {
  return (
    <View style={[x.scene, { backgroundColor: color }, style]}>
      <View style={x.sun} />
      <View style={x.hill} />
      <Text style={[x.letter, { fontSize: size }]}>{letter}</Text>
    </View>
  );
}

const NEWS = ['🪷 Mùa sen: đặt sớm, phòng đẹp', '🎟️ Nhập mã SEN10 giảm 10%', '🚲 Nhấn giữ thẻ để lưu chỗ thích'];
const pad = (n: number) => String(n).padStart(2, '0');
const secondsLeft = () => Math.floor((new Date().setHours(24, 0, 0, 0) - Date.now()) / 1000);

// Bảng tin tự đổi mỗi 3 giây và đồng hồ đếm ngược ưu đãi
export function Deal() {
  const [left, setLeft] = useState(secondsLeft);
  useEffect(() => {
    const timer = setInterval(() => setLeft(secondsLeft()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <View style={x.deal}>
      <Text style={x.dealTitle}>Giờ vàng hôm nay</Text>
      <Text style={x.clock}>{pad(Math.floor(left / 3600))}:{pad(Math.floor(left / 60) % 60)}:{pad(left % 60)}</Text>
      <Text style={x.white}>{NEWS[Math.floor(left / 3) % NEWS.length]}</Text>
    </View>
  );
}

export function Snackbar({ text, onUndo, onHide }: { text: string; onUndo: () => void; onHide: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onHide, 3000);
    return () => clearTimeout(timer);
  }, [text]);
  return (
    <View style={x.snack}>
      <Text style={[x.white, { flex: 1 }]}>{text}</Text>
      <Pressable onPress={onUndo} hitSlop={12}><Text style={x.undo}>Hoàn tác</Text></Pressable>
    </View>
  );
}

const x = StyleSheet.create({
  scene: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  sun: { position: 'absolute', top: 8, right: 10, width: 18, height: 18, borderRadius: 9, backgroundColor: '#FFD66B' },
  hill: { position: 'absolute', bottom: -40, left: -20, right: -20, height: 65, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.22)' },
  letter: { color: '#fff', fontWeight: '900' },
  deal: { backgroundColor: colors.accent, borderRadius: radius.card, padding: space.md, gap: 4 },
  dealTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  clock: { color: '#fff', fontSize: 30, fontWeight: '900', fontVariant: ['tabular-nums'] },
  white: { color: '#fff' },
  snack: { position: 'absolute', left: space.md, right: space.md, bottom: space.lg, flexDirection: 'row', backgroundColor: colors.ink, padding: space.md, borderRadius: 14 },
  undo: { color: '#FFD66B', fontWeight: '800' },
});
