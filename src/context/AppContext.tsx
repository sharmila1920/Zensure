import React, { createContext, useContext, useState, useCallback } from 'react';
import { Rider, Policy, Claim, WalletTransaction, Trip, WeatherAlert, TriggerType } from '@/lib/types';
import {
  mockRider, mockPolicy, mockTrips, mockClaims, mockTransactions,
  mockWeatherAlerts, calculatePayout, validateClaim, mockAllRiders, mockAllClaims,
} from '@/lib/mock-data';

interface AppState {
  rider: Rider;
  policy: Policy;
  trips: Trip[];
  claims: Claim[];
  transactions: WalletTransaction[];
  weatherAlerts: WeatherAlert[];
  allRiders: Rider[];
  allClaims: Claim[];
  isAuthenticated: boolean;
  isAdmin: boolean;
  userRole: 'rider' | 'admin' | null;
  onboardingComplete: boolean;
}

interface AppContextType extends AppState {
  login: (phone: string, role: 'rider' | 'admin') => void;
  logout: () => void;
  completeOnboarding: (zone: string, upiId: string) => void;
  triggerClaim: (triggerType: TriggerType) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    rider: mockRider,
    policy: mockPolicy,
    trips: mockTrips,
    claims: mockClaims,
    transactions: mockTransactions,
    weatherAlerts: mockWeatherAlerts,
    allRiders: mockAllRiders,
    allClaims: mockAllClaims,
    isAuthenticated: false,
    isAdmin: false,
    userRole: null,
    onboardingComplete: true,
  });

  const login = useCallback((phone: string, role: 'rider' | 'admin') => {
    setState(s => ({
      ...s,
      isAuthenticated: true,
      userRole: role,
      isAdmin: role === 'admin',
      onboardingComplete: role === 'admin' ? true : s.onboardingComplete,
    }));
  }, []);

  const logout = useCallback(() => {
    setState(s => ({ ...s, isAuthenticated: false, isAdmin: false, userRole: null }));
  }, []);

  const completeOnboarding = useCallback((zone: string, upiId: string) => {
    setState(s => ({
      ...s,
      rider: { ...s.rider, zone, upiId },
      onboardingComplete: true,
    }));
  }, []);

  const triggerClaim = useCallback((triggerType: TriggerType) => {
    const activeTrip = state.trips.find(t => t.status === 'active');
    if (!activeTrip) return;

    const distanceFromDrop = Math.random() * 60;
    const idleTime = Math.random() * 15;
    const validation = validateClaim(distanceFromDrop, idleTime);
    const payoutAmount = calculatePayout(triggerType, activeTrip.distance);

    const newClaim: Claim = {
      id: `c${Date.now()}`,
      tripId: activeTrip.id,
      riderId: state.rider.id,
      triggerType,
      payoutAmount,
      status: validation.valid ? 'approved' : 'rejected',
      timestamp: new Date().toISOString(),
      validationDetails: {
        distanceFromDrop: Math.round(distanceFromDrop),
        idleTime: Math.round(idleTime),
      },
    };

    const newTransaction: WalletTransaction | null = validation.valid ? {
      id: `w${Date.now()}`,
      riderId: state.rider.id,
      amount: payoutAmount,
      type: 'credit',
      description: `Payout: ${triggerType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}`,
      timestamp: new Date().toISOString(),
    } : null;

    setState(s => ({
      ...s,
      claims: [newClaim, ...s.claims],
      allClaims: [newClaim, ...s.allClaims],
      transactions: newTransaction ? [newTransaction, ...s.transactions] : s.transactions,
      rider: validation.valid
        ? { ...s.rider, walletBalance: s.rider.walletBalance + payoutAmount }
        : s.rider,
    }));
  }, [state.trips, state.rider.id]);

  return (
    <AppContext.Provider value={{ ...state, login, logout, completeOnboarding, triggerClaim }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
