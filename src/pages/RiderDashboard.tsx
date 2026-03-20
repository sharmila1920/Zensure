import { useApp } from '@/context/AppContext';
import { getRiskLevel } from '@/lib/mock-data';
import { TRIGGER_LABELS, type TriggerType } from '@/lib/types';
import {
  Shield, Wallet, AlertTriangle, TrendingUp,
  CloudRain, Thermometer, Car, MapPinOff, Navigation, Clock,
} from 'lucide-react';

function RiskBadge({ score }: { score: number }) {
  const level = getRiskLevel(score);
  const styles = {
    low: 'bg-risk-low/10 text-risk-low',
    medium: 'bg-risk-medium/10 text-risk-medium',
    high: 'bg-risk-high/10 text-risk-high',
  };
  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${styles[level]}`}>
      {level} Risk
    </span>
  );
}

const triggerIcons: Record<TriggerType, React.ReactNode> = {
  customer_not_reachable: <MapPinOff className="w-4 h-4" />,
  fake_address: <Navigation className="w-4 h-4" />,
  heavy_rain: <CloudRain className="w-4 h-4" />,
  high_temperature: <Thermometer className="w-4 h-4" />,
  traffic_delay: <Car className="w-4 h-4" />,
};

export default function RiderDashboard() {
  const { rider, policy, weatherAlerts, triggerClaim, claims, trips } = useApp();
  const activeTrip = trips.find(t => t.status === 'active');

  return (
    <div className="pb-24 px-4 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 animate-fade-up">
        <div>
          <p className="text-sm text-muted-foreground">Good afternoon,</p>
          <h1 className="text-xl font-bold">{rider.name}</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
          {rider.name.split(' ').map(n => n[0]).join('')}
        </div>
      </div>

      {/* Weather Alerts */}
      {weatherAlerts.length > 0 && (
        <div className="mb-5 space-y-2 animate-fade-up" style={{ animationDelay: '80ms' }}>
          {weatherAlerts.map((alert, i) => (
            <div key={i} className={`p-3 rounded-xl flex items-start gap-3 text-sm ${
              alert.severity === 'critical'
                ? 'bg-destructive/10 text-destructive'
                : 'bg-warning/10 text-warning'
            }`}>
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">{alert.zone}: {alert.type === 'temperature' ? `${alert.value}°C` : `${alert.value}mm rain`}</p>
                <p className="text-xs opacity-80 mt-0.5">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Policy Card */}
      <div className="bg-card rounded-2xl p-5 shadow-sm border mb-4 animate-fade-up" style={{ animationDelay: '120ms' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Active Policy</span>
          </div>
          <RiskBadge score={policy.riskScore} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Premium</p>
            <p className="text-lg font-bold">₹{policy.premium}<span className="text-xs font-normal text-muted-foreground">/wk</span></p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Zone</p>
            <p className="text-sm font-semibold">{rider.zone}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Risk Score</p>
            <div className="flex items-center gap-1">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${policy.riskScore * 100}%` }} />
              </div>
              <span className="text-xs font-medium">{Math.round(policy.riskScore * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Quick View */}
      <div className="bg-card rounded-2xl p-5 shadow-sm border mb-6 animate-fade-up" style={{ animationDelay: '160ms' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Wallet Balance</span>
          </div>
          <TrendingUp className="w-4 h-4 text-success" />
        </div>
        <p className="text-3xl font-bold mt-2">₹{rider.walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
        <p className="text-xs text-muted-foreground mt-1">UPI: {rider.upiId}</p>
      </div>

      {/* Active Trip */}
      {activeTrip && (
        <div className="mb-6 animate-fade-up" style={{ animationDelay: '200ms' }}>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Active Trip
          </h3>
          <div className="bg-card rounded-2xl p-4 shadow-sm border">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="w-0.5 h-6 bg-border" />
                <div className="w-2 h-2 rounded-full bg-destructive" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Pickup</p>
                <p className="text-sm font-medium mb-2">{activeTrip.pickupLocation}</p>
                <p className="text-xs text-muted-foreground">Drop</p>
                <p className="text-sm font-medium">{activeTrip.dropLocation}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Navigation className="w-3 h-3" />{activeTrip.distance} km</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(activeTrip.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>
      )}

      {/* Trigger Simulation */}
      <div className="animate-fade-up" style={{ animationDelay: '240ms' }}>
        <h3 className="text-sm font-semibold mb-3">Trigger Simulation</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {(Object.entries(TRIGGER_LABELS) as [TriggerType, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => triggerClaim(key)}
              disabled={!activeTrip}
              className="p-3.5 bg-card border rounded-xl text-left transition-all active:scale-[0.97] hover:border-primary/30 hover:shadow-sm disabled:opacity-40"
            >
              <div className="flex items-center gap-2 mb-1 text-primary">
                {triggerIcons[key]}
                <span className="text-xs font-semibold">{label}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Simulate trigger</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Claims */}
      {claims.length > 0 && (
        <div className="mt-6 animate-fade-up" style={{ animationDelay: '280ms' }}>
          <h3 className="text-sm font-semibold mb-3">Recent Claims</h3>
          <div className="space-y-2">
            {claims.slice(0, 3).map(claim => (
              <div key={claim.id} className="bg-card rounded-xl p-3.5 border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    claim.status === 'approved' ? 'bg-success/10 text-success' :
                    claim.status === 'rejected' ? 'bg-destructive/10 text-destructive' :
                    'bg-warning/10 text-warning'
                  }`}>
                    {triggerIcons[claim.triggerType]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{TRIGGER_LABELS[claim.triggerType]}</p>
                    <p className="text-xs text-muted-foreground capitalize">{claim.status}</p>
                  </div>
                </div>
                <p className={`text-sm font-bold ${claim.status === 'approved' ? 'text-success' : 'text-muted-foreground'}`}>
                  {claim.status === 'approved' ? '+' : ''}₹{claim.payoutAmount}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
