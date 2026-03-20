import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Shield, Phone, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const { login } = useApp();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [role, setRole] = useState<'rider' | 'admin'>('rider');

  const handleSendOtp = () => {
    if (phone.length >= 10) setStep('otp');
  };

  const handleVerify = () => {
    if (otp.length === 4) login(phone, role);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="animate-fade-up w-full max-w-sm">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-center tracking-tight mb-1">Zensure</h1>
          <p className="text-sm text-muted-foreground text-center mb-10">GigShield — Income Protection for Riders</p>

          {/* Role Toggle */}
          <div className="flex bg-muted rounded-xl p-1 mb-8">
            <button
              onClick={() => setRole('rider')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                role === 'rider' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground'
              }`}
            >
              Rider
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                role === 'admin' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground'
              }`}
            >
              Admin
            </button>
          </div>

          {step === 'phone' ? (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 bg-card border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
              </div>
              <button
                onClick={handleSendOtp}
                disabled={phone.length < 10}
                className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40 transition-all active:scale-[0.98] hover:shadow-lg hover:shadow-primary/20"
              >
                Send OTP <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Enter OTP</label>
                <div className="flex gap-3 justify-center">
                  {[0, 1, 2, 3].map(i => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      value={otp[i] || ''}
                      onChange={e => {
                        const val = e.target.value;
                        if (/^\d?$/.test(val)) {
                          const newOtp = otp.split('');
                          newOtp[i] = val;
                          setOtp(newOtp.join(''));
                          if (val && e.target.nextElementSibling) {
                            (e.target.nextElementSibling as HTMLInputElement).focus();
                          }
                        }
                      }}
                      className="w-14 h-14 text-center text-xl font-bold bg-card border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground text-center mt-3">Use any 4-digit code to proceed</p>
              </div>
              <button
                onClick={handleVerify}
                disabled={otp.length < 4}
                className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40 transition-all active:scale-[0.98] hover:shadow-lg hover:shadow-primary/20"
              >
                Verify & Login <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => { setStep('phone'); setOtp(''); }} className="w-full py-2 text-sm text-muted-foreground">
                ← Change number
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="text-xs text-muted-foreground text-center pb-6">Parametric insurance for India's gig economy</p>
    </div>
  );
}
