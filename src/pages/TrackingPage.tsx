import { useApp } from '@/context/AppContext';
import { Navigation, Clock, MapPin } from 'lucide-react';

export default function TrackingPage() {
  const { trips } = useApp();
  const activeTrip = trips.find(t => t.status === 'active');

  return (
    <div className="pb-24 px-4 pt-6">
      <h1 className="text-xl font-bold mb-5 animate-fade-up">Live Tracking</h1>

      {/* Simulated Map */}
      <div className="bg-card rounded-2xl border overflow-hidden mb-5 animate-fade-up" style={{ animationDelay: '80ms' }}>
        <div className="h-48 bg-muted relative flex items-center justify-center">
          <div className="text-center">
            <Navigation className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">GPS Simulation Active</p>
            {activeTrip && (
              <p className="text-xs font-mono text-muted-foreground mt-1">
                {activeTrip.lat.toFixed(4)}°N, {activeTrip.lng.toFixed(4)}°E
              </p>
            )}
          </div>
          {/* Pulse effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 rounded-full bg-primary/20 pulse-ring absolute -translate-x-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      {/* Trip History */}
      <h3 className="text-sm font-semibold mb-3 animate-fade-up" style={{ animationDelay: '120ms' }}>Trip History</h3>
      <div className="space-y-3">
        {trips.map((trip, i) => (
          <div
            key={trip.id}
            className="bg-card rounded-xl p-4 border animate-fade-up"
            style={{ animationDelay: `${160 + i * 60}ms` }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${trip.status === 'active' ? 'bg-success animate-pulse' : trip.status === 'completed' ? 'bg-muted-foreground' : 'bg-destructive'}`} />
                <span className="text-xs font-medium capitalize">{trip.status}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {new Date(trip.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex flex-col items-center mt-1">
                <MapPin className="w-3 h-3 text-primary" />
                <div className="w-0.5 h-4 bg-border" />
                <MapPin className="w-3 h-3 text-destructive" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{trip.pickupLocation}</p>
                <p className="text-xs text-muted-foreground mt-3">{trip.dropLocation}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{trip.distance} km</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
