export interface Rider {
  id: string;
  phone: string;
  name: string;
  zone: string;
  walletBalance: number;
  upiId: string;
  avatar?: string;
}

export interface Policy {
  id: string;
  riderId: string;
  premium: number;
  riskScore: number;
  active: boolean;
  startDate: string;
  endDate: string;
}

export interface Trip {
  id: string;
  riderId: string;
  distance: number;
  status: 'active' | 'completed' | 'cancelled';
  pickupLocation: string;
  dropLocation: string;
  timestamp: string;
  lat: number;
  lng: number;
}

export interface Claim {
  id: string;
  tripId: string;
  riderId: string;
  triggerType: 'customer_not_reachable' | 'fake_address' | 'heavy_rain' | 'high_temperature' | 'traffic_delay';
  payoutAmount: number;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  timestamp: string;
  validationDetails?: {
    distanceFromDrop: number;
    idleTime: number;
  };
}

export interface WalletTransaction {
  id: string;
  riderId: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  timestamp: string;
}

export interface WeatherAlert {
  type: 'temperature' | 'rainfall';
  value: number;
  zone: string;
  severity: 'warning' | 'critical';
  message: string;
}

export type RiskLevel = 'low' | 'medium' | 'high';

export type TriggerType = Claim['triggerType'];

export const TRIGGER_LABELS: Record<TriggerType, string> = {
  customer_not_reachable: 'Customer Not Reachable',
  fake_address: 'Fake Address',
  heavy_rain: 'Heavy Rain',
  high_temperature: 'High Temperature',
  traffic_delay: 'Traffic Delay',
};

export const ZONES = [
  'Koramangala',
  'HSR Layout',
  'Indiranagar',
  'Whitefield',
  'BTM Layout',
  'JP Nagar',
  'Marathahalli',
  'Electronic City',
];
