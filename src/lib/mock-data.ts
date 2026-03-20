import { Rider, Policy, Trip, Claim, WalletTransaction, WeatherAlert } from './types';

export const mockRider: Rider = {
  id: 'r1',
  phone: '+91 98765 43210',
  name: 'Arjun Mehta',
  zone: 'Koramangala',
  walletBalance: 1247.50,
  upiId: 'arjun@upi',
};

export const mockPolicy: Policy = {
  id: 'p1',
  riderId: 'r1',
  premium: 32,
  riskScore: 0.42,
  active: true,
  startDate: '2026-03-14',
  endDate: '2026-03-21',
};

export const mockTrips: Trip[] = [
  { id: 't1', riderId: 'r1', distance: 4.2, status: 'completed', pickupLocation: 'Koramangala 4th Block', dropLocation: 'HSR Layout Sector 2', timestamp: '2026-03-20T10:30:00', lat: 12.9352, lng: 77.6245 },
  { id: 't2', riderId: 'r1', distance: 2.8, status: 'completed', pickupLocation: 'Forum Mall', dropLocation: 'Sony Signal', timestamp: '2026-03-20T12:15:00', lat: 12.9341, lng: 77.6119 },
  { id: 't3', riderId: 'r1', distance: 6.1, status: 'active', pickupLocation: 'Indiranagar 100ft Road', dropLocation: 'Whitefield Main Road', timestamp: '2026-03-20T14:45:00', lat: 12.9716, lng: 77.6412 },
];

export const mockClaims: Claim[] = [
  { id: 'c1', tripId: 't1', riderId: 'r1', triggerType: 'customer_not_reachable', payoutAmount: 85, status: 'approved', timestamp: '2026-03-20T10:55:00', validationDetails: { distanceFromDrop: 12, idleTime: 8 } },
  { id: 'c2', tripId: 't2', riderId: 'r1', triggerType: 'heavy_rain', payoutAmount: 120, status: 'approved', timestamp: '2026-03-20T12:40:00', validationDetails: { distanceFromDrop: 5, idleTime: 12 } },
  { id: 'c3', tripId: 't3', riderId: 'r1', triggerType: 'traffic_delay', payoutAmount: 65, status: 'pending', timestamp: '2026-03-20T15:10:00', validationDetails: { distanceFromDrop: 45, idleTime: 6 } },
];

export const mockTransactions: WalletTransaction[] = [
  { id: 'w1', riderId: 'r1', amount: 85, type: 'credit', description: 'Payout: Customer Not Reachable', timestamp: '2026-03-20T11:00:00' },
  { id: 'w2', riderId: 'r1', amount: 32, type: 'debit', description: 'Weekly Premium', timestamp: '2026-03-19T00:00:00' },
  { id: 'w3', riderId: 'r1', amount: 120, type: 'credit', description: 'Payout: Heavy Rain', timestamp: '2026-03-20T12:45:00' },
  { id: 'w4', riderId: 'r1', amount: 500, type: 'credit', description: 'Wallet Top-up via UPI', timestamp: '2026-03-18T09:30:00' },
  { id: 'w5', riderId: 'r1', amount: 32, type: 'debit', description: 'Weekly Premium', timestamp: '2026-03-12T00:00:00' },
];

export const mockWeatherAlerts: WeatherAlert[] = [
  { type: 'rainfall', value: 62, zone: 'Koramangala', severity: 'critical', message: 'Heavy rainfall expected. Auto-payout enabled.' },
  { type: 'temperature', value: 41, zone: 'Whitefield', severity: 'warning', message: 'High temperature alert. Stay hydrated.' },
];

// Admin mock data
export const mockAllRiders: Rider[] = [
  mockRider,
  { id: 'r2', phone: '+91 87654 32109', name: 'Priya Sharma', zone: 'HSR Layout', walletBalance: 890, upiId: 'priya@upi' },
  { id: 'r3', phone: '+91 76543 21098', name: 'Rahul Singh', zone: 'Indiranagar', walletBalance: 2100, upiId: 'rahul@upi' },
  { id: 'r4', phone: '+91 65432 10987', name: 'Kavitha R', zone: 'Whitefield', walletBalance: 560, upiId: 'kavitha@upi' },
  { id: 'r5', phone: '+91 54321 09876', name: 'Deepak Kumar', zone: 'BTM Layout', walletBalance: 1780, upiId: 'deepak@upi' },
];

export const mockAllClaims: Claim[] = [
  ...mockClaims,
  { id: 'c4', tripId: 't4', riderId: 'r2', triggerType: 'fake_address', payoutAmount: 95, status: 'approved', timestamp: '2026-03-20T09:20:00', validationDetails: { distanceFromDrop: 8, idleTime: 10 } },
  { id: 'c5', tripId: 't5', riderId: 'r3', triggerType: 'high_temperature', payoutAmount: 70, status: 'flagged', timestamp: '2026-03-20T13:00:00', validationDetails: { distanceFromDrop: 200, idleTime: 1 } },
  { id: 'c6', tripId: 't6', riderId: 'r4', triggerType: 'traffic_delay', payoutAmount: 55, status: 'approved', timestamp: '2026-03-20T11:30:00', validationDetails: { distanceFromDrop: 20, idleTime: 7 } },
  { id: 'c7', tripId: 't7', riderId: 'r5', triggerType: 'customer_not_reachable', payoutAmount: 90, status: 'rejected', timestamp: '2026-03-20T08:45:00', validationDetails: { distanceFromDrop: 300, idleTime: 0 } },
];

export function calculatePremium(weatherRisk: number, zoneRisk: number, historicalDisruptions: number): number {
  const base = 25;
  const weatherFactor = weatherRisk * 5;
  const zoneFactor = zoneRisk * 4;
  const histFactor = historicalDisruptions * 2;
  return Math.min(40, Math.max(25, base + weatherFactor + zoneFactor + histFactor));
}

export function calculatePayout(triggerType: string, distance: number): number {
  const baseAmounts: Record<string, number> = {
    customer_not_reachable: 50,
    fake_address: 60,
    heavy_rain: 80,
    high_temperature: 40,
    traffic_delay: 35,
  };
  const base = baseAmounts[triggerType] || 50;
  const multiplier = 5;
  return Math.round(base + distance * multiplier);
}

export function validateClaim(distanceFromDrop: number, idleTime: number): { valid: boolean; reason?: string } {
  if (distanceFromDrop > 50) return { valid: false, reason: 'Too far from drop location' };
  if (idleTime < 5) return { valid: false, reason: 'Insufficient idle time at location' };
  return { valid: true };
}

export function getRiskLevel(score: number): 'low' | 'medium' | 'high' {
  if (score < 0.35) return 'low';
  if (score < 0.65) return 'medium';
  return 'high';
}
