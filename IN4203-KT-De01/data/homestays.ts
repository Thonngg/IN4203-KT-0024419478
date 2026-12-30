import type { Homestay, PromoSlide } from '../types';

// Tọa độ Trường Đại học Đồng Tháp (Cao Lãnh)
export const SCHOOL_LOCATION = {
  name: 'Trường ĐH Đồng Tháp',
  lat: 10.4207,
  lng: 105.6438,
};

// Tính khoảng cách theo công thức Haversine (đơn vị: km)
export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function formatVND(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
}

export const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 'p1',
    badge: 'ƯU ĐÃI MÙA SEN',
    title: 'Trọn vị\nĐồng Tháp',
    subtitle: 'Giảm đến 20% phòng ven hồ sen cho kỳ nghỉ cuối tuần.',
    cta: 'Khám phá ngay',
    image: require('../assets/promo_sen.jpg'),
    targetArea: 'Cao Lãnh',
    accentColor: '#D93D6E',
  },
  {
    id: 'p2',
    badge: 'LÀNG HOA SA ĐÉC',
    title: 'Rực rỡ sắc hoa\nmiền Tây',
    subtitle: 'Nghỉ dưỡng giữa vườn cúc mâm xôi & hoa giấy thơ mộng.',
    cta: 'Xem phòng đẹp',
    image: require('../assets/promo_lang_hoa.jpg'),
    targetArea: 'Sa Đéc',
    accentColor: '#D9820B',
  },
  {
    id: 'p3',
    badge: 'BÌNH MINH THÁP MƯỜI',
    title: 'Thức dậy bên\ncánh đồng xanh',
    subtitle: 'Không gian tre gỗ yên bình, giá chỉ từ 260.000đ/đêm.',
    cta: 'Đặt sớm giá tốt',
    image: require('../assets/promo_thap_muoi.jpg'),
    targetArea: 'Tháp Mười',
    accentColor: '#1E826C',
  },
];

export const HOMESTAYS: Homestay[] = [
  {
    id: '1',
    name: 'Nhà Sen Homestay',
    area: 'Cao Lãnh',
    price: 380000,
    originalPrice: 460000,
    lat: 10.4615,
    lng: 105.6362,
    desc: 'Căn nhà gỗ mộc mạc soi bóng bên hồ sen hồng ngát hương, cách Trường Đại học Đồng Tháp chỉ vài phút di chuyển. Buổi sáng thưởng thức trà sen nóng ngay trên sàn gỗ và ngắm bình minh lấp lánh trên mặt nước.',
    image: require('../assets/nha_sen.jpg'),
    rating: 4.9,
    reviews: 128,
    tag: 'Gần Trường nhất',
    address: 'Đường Phạm Hữu Lầu, P. 6, TP. Cao Lãnh',
    hostName: 'Cô Lan Anh',
    maxGuests: 4,
    amenities: ['Wi-Fi nhanh', 'Máy lạnh', 'Sân hồ sen', 'Trà sen miễn phí', 'Chỗ đậu xe', 'Bếp riêng'],
  },
  {
    id: '2',
    name: 'Cánh Đồng Homestay',
    area: 'Tháp Mười',
    price: 260000,
    originalPrice: 320000,
    lat: 10.5256,
    lng: 105.8452,
    desc: 'Bungalow tre gỗ ấm cúng mở ra tầm nhìn bao la xuống những cánh đồng lúa xanh mướt. Không khí trong lành, rất thích hợp cho nhóm bạn sinh viên hoặc gia đình muốn tìm lại sự tĩnh lặng cuối tuần.',
    image: require('../assets/canh_dong.jpg'),
    rating: 4.8,
    reviews: 94,
    tag: 'Giá tốt nhất',
    address: 'Xã Mỹ Hòa, Huyện Tháp Mười',
    hostName: 'Chú Minh Tâm',
    maxGuests: 6,
    amenities: ['Wi-Fi miễn phí', 'Quạt & máy lạnh', 'Ban công đồng lúa', 'Xe đạp miễn phí', 'Sân BBQ', 'Bãi đậu xe'],
  },
  {
    id: '3',
    name: 'Vườn Hoa Sa Đéc',
    area: 'Sa Đéc',
    price: 450000,
    originalPrice: 540000,
    lat: 10.2912,
    lng: 105.7586,
    desc: 'Ngôi nhà mái ngói cổ kính rực rỡ sắc hoa giấy hồng và cúc vạn thọ vàng ươm quanh hiên. Từng góc nhỏ đều được chăm chút tinh tế để bạn thỏa sức chụp ảnh lưu niệm trong chuyến du lịch Sa Đéc.',
    image: require('../assets/vuon_hoa.jpg'),
    rating: 4.9,
    reviews: 162,
    tag: 'Được yêu thích',
    address: 'Đường Hoa Sa Nhiên, TP. Sa Đéc',
    hostName: 'Chị Thảo Vy',
    maxGuests: 4,
    amenities: ['Wi-Fi tốc độ cao', 'Máy lạnh', 'Vườn hoa chụp ảnh', 'Bữa sáng nhẹ', 'Bàn trà sân vườn', 'Giặt ủi'],
  },
  {
    id: '4',
    name: 'Bến Sông Mekong',
    area: 'Lấp Vò',
    price: 420000,
    lat: 10.3654,
    lng: 105.5123,
    desc: 'Nhà sàn gỗ ven sông thơ mộng với dàn đèn lồng vàng ấm áp khi hoàng hôn buông xuống. Du khách có thể thư giãn trên võng đón gió sông hoặc trải nghiệm chèo xuồng ngắm rặng dừa nước xanh rì.',
    image: require('../assets/ben_song.jpg'),
    rating: 4.7,
    reviews: 76,
    tag: 'View sông đẹp',
    address: 'Bờ kè Tân Khánh Trung, Huyện Lấp Vò',
    hostName: 'Anh Quốc Bảo',
    maxGuests: 5,
    amenities: ['Wi-Fi miễn phí', 'Máy lạnh', 'Bến xuồng riêng', 'Võng ngắm sông', 'Sân nướng BBQ', 'Chỗ đậu xe'],
  },
  {
    id: '5',
    name: 'Gió Sen Villa',
    area: 'Cao Lãnh',
    price: 520000,
    originalPrice: 620000,
    lat: 10.4682,
    lng: 105.6445,
    desc: 'Không gian lưu trú rộng rãi, thoáng mát mang đậm nét miền Tây đương đại. Chỉ mất 5 phút chạy xe tới trung tâm Cao Lãnh và rất tiện lợi cho nhóm bạn đi công tác hoặc tham quan.',
    image: require('../assets/promo_sen.jpg'),
    rating: 4.9,
    reviews: 88,
    tag: 'Phòng rộng rãi',
    address: 'Đường Nguyễn Huệ, P. 1, TP. Cao Lãnh',
    hostName: 'Chị Mỹ Duyên',
    maxGuests: 6,
    amenities: ['Wi-Fi mạnh', 'Điều hòa', 'Phòng khách chung', 'Bếp đầy đủ', 'Sân vườn rộng', 'Đậu ô tô'],
  },
  {
    id: '6',
    name: 'Hương Lúa Ecolodge',
    area: 'Tháp Mười',
    price: 310000,
    lat: 10.5112,
    lng: 105.8124,
    desc: 'Chòi nghỉ mái lá ven đầm sen và ruộng lúa bạt ngàn, thiết kế tối giản gần gũi với thiên nhiên. Địa điểm lý tưởng để đọc sách, nghỉ dưỡng và thưởng thức ẩm thực đồng quê Đồng Tháp.',
    image: require('../assets/promo_thap_muoi.jpg'),
    rating: 4.8,
    reviews: 63,
    tag: 'Yên tĩnh',
    address: 'Ấp 2, Xã Trường Xuân, Tháp Mười',
    hostName: 'Cô Thu Hà',
    maxGuests: 3,
    amenities: ['Wi-Fi miễn phí', 'Máy lạnh', 'Võng thư giãn', 'Trà thảo mộc', 'Xe đạp', 'Hồ sen riêng'],
  },
];

export const AREAS = ['Tất cả', 'Cao Lãnh', 'Sa Đéc', 'Tháp Mười', 'Lấp Vò'];
