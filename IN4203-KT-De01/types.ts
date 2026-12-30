import type { ImageSourcePropType } from 'react-native';

export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number; // VND per night
  lat: number;
  lng: number;
  desc: string;
  image: ImageSourcePropType;
  rating: number;
  reviews: number;
  tag: string;
  address: string;
  hostName: string;
  maxGuests: number;
  amenities: string[];
  originalPrice?: number;
}

export interface PromoSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  image: ImageSourcePropType;
  targetArea?: string;
  accentColor: string;
}

// Screens of the app and the params each one receives
export type RootStackParamList = {
  Home: undefined;
  Detail: { homestay: Homestay };
  Booking: { homestay: Homestay };
};
