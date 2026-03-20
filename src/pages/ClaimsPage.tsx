import { useApp } from '@/context/AppContext';
import { TRIGGER_LABELS } from '@/lib/types';
import { FileCheck, Clock, XCircle, AlertTriangle } from 'lucide-react';

const statusConfig = {
  approved: { icon: FileCheck, color: 'text-success', bg: 'bg-success/10', label: 'Approved' },
  pending: { icon: Clock, color: 'text-warning', bg: 'bg-warning/10', label: 'Pending' },
  rejected: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Rejected' },
  flagged: { icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Flagged' },
};

export default function ClaimsPage() {
  const { claims } = useApp();

  const totalPayout = claims.filter(c => c.status === 'approved').reduce((sum, c) => sum + c.payoutAmount, 0);

  return (
    <div className="pb-24 px-4 pt-6">
      <h1 className="text-xl font-bold mb-5 animate-fade-up">Claims</h1>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6 animate-fade-up" style={{ animationDelay: '80ms' }}>
        <div className="bg-card rounded-xl p-3 border text-center">
          <p className="text-2xl font-bold">{claims.length}</p>
          <p className="text-xs text-muted-foreground">Total</p>
        </div>
        <div className="bg-card rounded-xl p-3 border text-center">
          <p className="text-2xl font-bold text-success">{claims.filter(c => c.status === 'approved').length}</p>
          <p className="text-xs text-muted-foreground">Approved</p>
        </div>
        <div className="bg-card rounded-xl p-3 border text-center">
          <p className="text-2xl font-bold">₹{totalPayout}</p>
          <p className="text-xs text-muted-foreground">Earned</p>
        </div>
      </div>

      {/* Claims List */}
      <div className="space-y-3">
        {claims.map((claim, i) => {
          const cfg = statusConfig[claim.status];
          const Icon = cfg.icon;
          return (
            <div
              key={claim.id}
              className="bg-card rounded-2xl p-4 border animate-fade-up"
              style={{ animationDelay: `${120 + i * 60}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${cfg.bg}`}>
                    <Icon className={`w-4 h-4 ${cfg.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{TRIGGER_LABELS[claim.triggerType]}</p>
                    <p className={`text-xs font-medium ${cfg.color}`}>{cfg.label}</p>
                  </div>
                </div>
                <p className={`text-base font-bold ${claim.status === 'approved' ? 'text-success' : 'text-muted-foreground'}`}>
                  ₹{claim.payoutAmount}
                </p>
              </div>
              {claim.validationDetails && (
                <div className="flex gap-4 text-xs text-muted-foreground bg-muted rounded-lg p-2.5">
                  <span>Distance: {claim.validationDetails.distanceFromDrop}m from drop</span>
                  <span>Idle: {claim.validationDetails.idleTime} min</span>
                </div>
              )}
              <p className="text-[10px] text-muted-foreground mt-2">
                {new Date(claim.timestamp).toLocaleString('en-IN')}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
