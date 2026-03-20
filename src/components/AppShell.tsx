import { useApp } from '@/context/AppContext';
import LoginPage from '@/pages/LoginPage';
import OnboardingPage from '@/pages/OnboardingPage';
import RiderDashboard from '@/pages/RiderDashboard';
import AdminDashboard from '@/pages/AdminDashboard';
import WalletPage from '@/pages/WalletPage';
import ClaimsPage from '@/pages/ClaimsPage';
import TrackingPage from '@/pages/TrackingPage';
import BottomNav from '@/components/BottomNav';
import { Routes, Route, Navigate } from 'react-router-dom';

export default function AppShell() {
  const { isAuthenticated, isAdmin, onboardingComplete } = useApp();

  if (!isAuthenticated) return <LoginPage />;
  if (isAdmin) return <AdminDashboard />;
  if (!onboardingComplete) return <OnboardingPage />;

  return (
    <div className="max-w-lg mx-auto min-h-screen bg-background">
      <Routes>
        <Route path="/" element={<RiderDashboard />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/claims" element={<ClaimsPage />} />
        <Route path="/tracking" element={<TrackingPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <BottomNav />
    </div>
  );
}
