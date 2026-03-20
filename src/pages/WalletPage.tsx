import { useApp } from '@/context/AppContext';
import { Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function WalletPage() {
  const { rider, transactions } = useApp();

  return (
    <div className="pb-24 px-4 pt-6">
      <h1 className="text-xl font-bold mb-5 animate-fade-up">Wallet</h1>

      {/* Balance Card */}
      <div className="bg-primary rounded-2xl p-6 mb-6 animate-fade-up" style={{ animationDelay: '80ms' }}>
        <div className="flex items-center gap-2 mb-1">
          <Wallet className="w-4 h-4 text-primary-foreground/70" />
          <span className="text-sm text-primary-foreground/70 font-medium">Available Balance</span>
        </div>
        <p className="text-4xl font-bold text-primary-foreground">
          ₹{rider.walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </p>
        <p className="text-xs text-primary-foreground/60 mt-2">UPI: {rider.upiId}</p>
      </div>

      {/* Transactions */}
      <h3 className="text-sm font-semibold mb-3 animate-fade-up" style={{ animationDelay: '120ms' }}>
        Transaction History
      </h3>
      <div className="space-y-2">
        {transactions.map((tx, i) => (
          <div
            key={tx.id}
            className="bg-card rounded-xl p-4 border flex items-center justify-between animate-fade-up"
            style={{ animationDelay: `${160 + i * 60}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                tx.type === 'credit' ? 'bg-success/10' : 'bg-destructive/10'
              }`}>
                {tx.type === 'credit'
                  ? <ArrowDownLeft className="w-4 h-4 text-success" />
                  : <ArrowUpRight className="w-4 h-4 text-destructive" />
                }
              </div>
              <div>
                <p className="text-sm font-medium">{tx.description}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(tx.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <p className={`text-sm font-bold ${tx.type === 'credit' ? 'text-success' : 'text-destructive'}`}>
              {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
