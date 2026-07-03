import type {ImageSourcePropType} from 'react-native';

export type ResortTab = 'hearth' | 'butler' | 'calendar' | 'comfort' | 'journey';

export type ArrivalSlide = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
};

export type ConciergeItem = {
  id: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
};

export type ResortEvent = {
  id: string;
  title: string;
  short: string;
  location: string;
  time: string;
  image: ImageSourcePropType;
  paragraphs: string[];
};

export type RoomClimate = {
  currentTemperature: number;
  desiredTemperature: number;
  mode: string;
  fanSpeed: string;
  turnOnTimer: string;
  turnOffTimer: string;
};

export type RoomLighting = {
  power: boolean;
  brightness: number;
  mode: string;
  turnOnTimer: string;
  turnOffTimer: string;
};

export type ConciergeRecord = {
  id: string;
  serviceId: string;
  title: string;
  createdAt: string;
};

export type TaxiTier = {
  id: string;
  title: string;
  waitingTime: string;
  pricePerKm: string;
  description: string;
  image: ImageSourcePropType;
};

export type TaxiBooking = {
  id: string;
  taxiId: string;
  title: string;
  mode: 'Book Now' | 'Schedule';
  scheduledAt?: string;
  createdAt: string;
};

export type ShuttleDeparture = {
  id: string;
  time: string;
  terminal: string;
  seats: number;
  platform: string;
};

export type ShuttleDay = {
  id: string;
  label: string;
  departures: ShuttleDeparture[];
};

export type StayMemory = {
  onboardingComplete: boolean;
  doNotDisturb: boolean;
  roomAccessRequest: boolean;
  emergencyConciergeRequest: boolean;
  featuredEventId: string;
  conciergeRequests: ConciergeRecord[];
  roomClimate: RoomClimate;
  roomLighting: RoomLighting;
  taxiSelections: string[];
  taxiBookings: TaxiBooking[];
  scheduledTaxi: TaxiBooking | null;
  airportShuttleFavorites: string[];
};
