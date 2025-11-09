import { useState } from 'react';
import { Bell, DollarSign, Sliders } from 'lucide-react';

export default function Settings() {
  const [minSpread, setMinSpread] = useState(1.5);
  const [maxGas, setMaxGas] = useState(2);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-6">
      {/* Alert Preferences */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-white/10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-accent" />
          Alert Preferences
        </h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Minimum Spread %
            </label>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.1"
              value={minSpread}
              onChange={(e) => setMinSpread(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-textMuted mt-1">
              <span>0.5%</span>
              <span className="font-semibold text-profit">{minSpread.toFixed(1)}%</span>
              <span>5%</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Max Gas Tolerance ($)
            </label>
            <input
              type="range"
              min="0.5"
              max="10"
              step="0.5"
              value={maxGas}
              onChange={(e) => setMaxGas(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-textMuted mt-1">
              <span>$0.50</span>
              <span className="font-semibold text-warning">${maxGas.toFixed(2)}</span>
              <span>$10</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-white/10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5 text-accent" />
          Notifications
        </h2>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Push Notifications</div>
            <div className="text-sm text-textMuted">Get alerted when opportunities arise</div>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              notifications ? 'bg-profit' : 'bg-surface border border-white/20'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Subscription */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-white/10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-accent" />
          Subscription
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-bg/50 rounded-md">
            <div>
              <div className="font-medium">Free Tier</div>
              <div className="text-sm text-textMuted">5 alerts per day</div>
            </div>
            <span className="text-profit font-semibold">Active</span>
          </div>

          <div className="p-4 bg-gradient-to-r from-profit/10 to-accent/10 rounded-md border border-profit/30">
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold">Pro Unlimited</div>
              <div className="text-2xl font-bold">$9.99<span className="text-sm text-textMuted">/mo</span></div>
            </div>
            <ul className="text-sm text-textMuted space-y-1 mb-4">
              <li>✓ Unlimited alerts</li>
              <li>✓ Priority notifications</li>
              <li>✓ Advanced analytics</li>
              <li>✓ Custom DEX pairs</li>
            </ul>
            <button className="w-full px-4 py-2 bg-profit text-white rounded-md font-medium hover:bg-profit/90 transition-colors">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}