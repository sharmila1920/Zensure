import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { MapPin, CreditCard, ArrowRight, Check } from 'lucide-react';
import { ZONES } from '@/lib/types';

export default function OnboardingPage() {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [zone, setZone] = useState('');
  const [upiId, setUpiId] = useState('');

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 pt-16 pb-8">
      {/* Progress */}
      <div className="flex gap-2 mb-10">
        {[0, 1].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= step ? 'bg-primary' : 'bg-muted'}`} />
        ))}
      </div>

      {step === 0 && (
        <div className="flex-1 animate-fade-up">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-1">Select Your Zone</h2>
          <p className="text-sm text-muted-foreground mb-6">Choose your primary delivery area</p>
          <div className="grid grid-cols-2 gap-3">
            {ZONES.map(z => (
              <button
                key={z}
                onClick={() => setZone(z)}
                className={`p-4 rounded-xl border-2 text-left text-sm font-medium transition-all active:scale-[0.97] ${
                  zone === z
                    ? 'border-primary bg-primary/5 text-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  {z}
                  {zone === z && <Check className="w-4 h-4 text-primary" />}
                </div>
              </button>
            ))}
          </div>
          <button
            onClick={() => zone && setStep(1)}
            disabled={!zone}
            className="w-full mt-8 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40 transition-all active:scale-[0.98]"
          >
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="flex-1 animate-fade-up">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <CreditCard className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-1">Link Payment</h2>
          <p className="text-sm text-muted-foreground mb-6">Add your UPI ID for instant payouts</p>
          <input
            type="text"
            placeholder="yourname@upi"
            value={upiId}
            onChange={e => setUpiId(e.target.value)}
            className="w-full px-4 py-3.5 bg-card border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <p className="text-xs text-muted-foreground mt-2">Payouts will be credited instantly to this UPI ID</p>
          <button
            onClick={() => completeOnboarding(zone, upiId)}
            disabled={!upiId}
            className="w-full mt-8 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40 transition-all active:scale-[0.98]"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => setStep(0)} className="w-full py-2 mt-2 text-sm text-muted-foreground">← Back</button>
        </div>
      )}
    </div>
  );
}
