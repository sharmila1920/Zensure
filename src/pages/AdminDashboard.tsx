import { useApp } from '@/context/AppContext';
import { TRIGGER_LABELS } from '@/lib/types';
import { mockAllRiders, mockAllClaims } from '@/lib/mock-data';
import { Users, Shield, Banknote, AlertTriangle, LogOut } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const statusColors = {
  approved: 'hsl(152, 60%, 42%)',
  pending: 'hsl(38, 92%, 50%)',
  rejected: 'hsl(0, 72%, 51%)',
  flagged: 'hsl(0, 72%, 51%)',
};

export default function AdminDashboard() {
  const { logout, allClaims } = useApp();
  const claims = allClaims.length > 0 ? allClaims : mockAllClaims;
  const riders = mockAllRiders;

  const totalPayouts = claims.filter(c => c.status === 'approved').reduce((s, c) => s + c.payoutAmount, 0);
  const activePolicies = riders.length;

  // Chart data
  const triggerCounts = Object.entries(TRIGGER_LABELS).map(([key, label]) => ({
    name: label.split(' ').slice(0, 2).join(' '),
    count: claims.filter(c => c.triggerType === key).length,
  }));

  const statusCounts = ['approved', 'pending', 'rejected', 'flagged'].map(s => ({
    name: s,
    value: claims.filter(c => c.status === s).length,
  })).filter(s => s.value > 0);

  const fraudFlags = claims.filter(c => {
    if (!c.validationDetails) return false;
    return c.validationDetails.distanceFromDrop > 100 || c.validationDetails.idleTime < 2;
  });

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-card border-b px-4 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg font-bold">Admin Dashboard</h1>
          <p className="text-xs text-muted-foreground">Zensure — GigShield</p>
        </div>
        <button onClick={logout} className="p-2 rounded-lg hover:bg-muted transition-colors active:scale-95">
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 pt-5 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 animate-fade-up">
          {[
            { icon: Users, label: 'Riders', value: riders.length, color: 'text-info' },
            { icon: Shield, label: 'Active Policies', value: activePolicies, color: 'text-primary' },
            { icon: Banknote, label: 'Total Payouts', value: `₹${totalPayouts}`, color: 'text-success' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-card rounded-xl p-3 border">
              <Icon className={`w-4 h-4 ${color} mb-2`} />
              <p className="text-lg font-bold">{value}</p>
              <p className="text-[10px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* Claims by Trigger Chart */}
        <div className="bg-card rounded-2xl p-4 border animate-fade-up" style={{ animationDelay: '80ms' }}>
          <h3 className="text-sm font-semibold mb-3">Claims by Trigger</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={triggerCounts}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="hsl(152, 60%, 42%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-card rounded-2xl p-4 border animate-fade-up" style={{ animationDelay: '120ms' }}>
          <h3 className="text-sm font-semibold mb-3">Claim Status</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie data={statusCounts} dataKey="value" cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={3}>
                  {statusCounts.map((entry) => (
                    <Cell key={entry.name} fill={statusColors[entry.name as keyof typeof statusColors]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {statusCounts.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: statusColors[s.name as keyof typeof statusColors] }} />
                  <span className="text-xs capitalize flex-1">{s.name}</span>
                  <span className="text-xs font-bold">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Claims Table */}
        <div className="bg-card rounded-2xl p-4 border animate-fade-up" style={{ animationDelay: '160ms' }}>
          <h3 className="text-sm font-semibold mb-3">Recent Claims</h3>
          <div className="space-y-2">
            {claims.slice(0, 6).map(claim => {
              const riderName = riders.find(r => r.id === claim.riderId)?.name || 'Unknown';
              return (
                <div key={claim.id} className="flex items-center gap-3 py-2 border-b last:border-0">
                  <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
                    {riderName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{riderName}</p>
                    <p className="text-[10px] text-muted-foreground">{TRIGGER_LABELS[claim.triggerType]}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold">₹{claim.payoutAmount}</p>
                    <span className={`text-[10px] font-medium capitalize ${
                      claim.status === 'approved' ? 'text-success' :
                      claim.status === 'flagged' ? 'text-destructive' :
                      claim.status === 'rejected' ? 'text-destructive' :
                      'text-warning'
                    }`}>{claim.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fraud Detection */}
        {fraudFlags.length > 0 && (
          <div className="bg-card rounded-2xl p-4 border animate-fade-up" style={{ animationDelay: '200ms' }}>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              Fraud Indicators
            </h3>
            <div className="space-y-2">
              {fraudFlags.map(claim => {
                const riderName = riders.find(r => r.id === claim.riderId)?.name || 'Unknown';
                const reasons: string[] = [];
                if (claim.validationDetails!.distanceFromDrop > 100) reasons.push('GPS anomaly');
                if (claim.validationDetails!.idleTime < 2) reasons.push('Abnormal speed');
                return (
                  <div key={claim.id} className="bg-destructive/5 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium">{riderName}</p>
                      <p className="text-[10px] text-destructive">{reasons.join(', ')}</p>
                    </div>
                    <span className="text-[10px] bg-destructive/10 text-destructive px-2 py-0.5 rounded-md font-medium">Flagged</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
