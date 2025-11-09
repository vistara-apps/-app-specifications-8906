import { useState, useEffect } from 'react';
import { AlertCircle, Zap } from 'lucide-react';
import AlertCard from './AlertCard';
import { generateMockAlerts } from '../utils/mockData';
import type { ArbAlert } from '../types';

export default function Scanner() {
  const [alerts, setAlerts] = useState<ArbAlert[]>([]);
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    // Initial alerts
    setAlerts(generateMockAlerts(3));

    // Simulate real-time alerts
    const interval = setInterval(() => {
      if (isScanning && Math.random() > 0.7) {
        const newAlert = generateMockAlerts(1)[0];
        setAlerts(prev => [newAlert, ...prev].slice(0, 10));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isScanning]);

  return (
    <div className="space-y-6">
      {/* Scanner Status */}
      <div className="bg-surface rounded-lg p-4 sm:p-6 shadow-card border border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${isScanning ? 'bg-profit animate-pulse' : 'bg-textMuted'}`} />
            <div>
              <h2 className="text-lg font-semibold">Scanner Status</h2>
              <p className="text-sm text-textMuted">
                {isScanning ? 'Monitoring 8 DEXs on Base' : 'Scanner paused'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsScanning(!isScanning)}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              isScanning
                ? 'bg-loss/20 text-loss hover:bg-loss/30'
                : 'bg-profit/20 text-profit hover:bg-profit/30'
            }`}
          >
            {isScanning ? 'Pause' : 'Resume'}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface rounded-lg p-4 shadow-card border border-white/10">
          <div className="text-sm text-textMuted mb-1">Active Alerts</div>
          <div className="text-2xl font-bold text-profit">{alerts.filter(a => a.status === 'active').length}</div>
        </div>
        <div className="bg-surface rounded-lg p-4 shadow-card border border-white/10">
          <div className="text-sm text-textMuted mb-1">Avg Spread</div>
          <div className="text-2xl font-bold">2.3%</div>
        </div>
        <div className="bg-surface rounded-lg p-4 shadow-card border border-white/10">
          <div className="text-sm text-textMuted mb-1">Today's Profit</div>
          <div className="text-2xl font-bold text-profit">$342</div>
        </div>
        <div className="bg-surface rounded-lg p-4 shadow-card border border-white/10">
          <div className="text-sm text-textMuted mb-1">Success Rate</div>
          <div className="text-2xl font-bold">94%</div>
        </div>
      </div>

      {/* Alert Feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Live Opportunities
          </h2>
          <span className="text-sm text-textMuted">{alerts.length} alerts</span>
        </div>

        {alerts.length === 0 ? (
          <div className="bg-surface rounded-lg p-12 text-center shadow-card border border-white/10">
            <AlertCircle className="w-12 h-12 text-textMuted mx-auto mb-4" />
            <p className="text-textMuted">No arbitrage opportunities detected</p>
            <p className="text-sm text-textMuted mt-2">Scanner is monitoring markets...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}