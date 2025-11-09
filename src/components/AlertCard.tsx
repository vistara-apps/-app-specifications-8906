import { useState } from 'react';
import { ArrowRight, Loader2, CheckCircle, XCircle, Share2, Bookmark } from 'lucide-react';
import ExecuteButton from './ExecuteButton';
import GasIndicator from './GasIndicator';
import { usePaymentContext } from '../hooks/usePaymentContext';
import type { ArbAlert } from '../types';

interface AlertCardProps {
  alert: ArbAlert;
}

export default function AlertCard({ alert }: AlertCardProps) {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<'success' | 'failed' | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executed, setExecuted] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSimulate = async () => {
    setIsSimulating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    const success = Math.random() > 0.2; // 80% success rate
    setSimulationResult(success ? 'success' : 'failed');
    setIsSimulating(false);
  };

  const handleExecute = async () => {
    try {
      setIsExecuting(true);
      await createSession();
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      setExecuted(true);
    } catch (error) {
      console.error('Execution failed:', error);
    } finally {
      setIsExecuting(false);
    }
  };

  const isExpired = alert.status === 'expired';
  const isProfitable = alert.netProfit > 5;

  return (
    <div className={`alert-card ${isProfitable && !isExpired ? 'profit' : ''} ${isExpired ? 'expired' : ''}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold">{alert.tokenPair}</h3>
            <span className={`profit-badge ${alert.spreadPercentage > 2 ? 'positive' : 'neutral'}`}>
              {alert.spreadPercentage.toFixed(2)}% spread
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-textMuted">
            <span className="bg-surface px-2 py-1 rounded">{alert.buyDex}</span>
            <ArrowRight className="w-4 h-4" />
            <span className="bg-surface px-2 py-1 rounded">{alert.sellDex}</span>
          </div>
        </div>
        <GasIndicator gasEstimate={alert.gasEstimate} />
      </div>

      {/* Profit Breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 p-3 bg-bg/50 rounded-md">
        <div>
          <div className="text-xs text-textMuted mb-1">Gross Profit</div>
          <div className="font-mono font-semibold text-profit">${alert.estimatedProfit.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-textMuted mb-1">Gas Cost</div>
          <div className="font-mono font-semibold text-loss">-${alert.gasEstimate.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-textMuted mb-1">DEX Fees</div>
          <div className="font-mono font-semibold text-loss">-${(alert.estimatedProfit * 0.003).toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-textMuted mb-1">Net Profit</div>
          <div className={`font-mono font-bold ${alert.netProfit > 0 ? 'text-profit' : 'text-loss'}`}>
            ${alert.netProfit.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Simulation Result */}
      {simulationResult && (
        <div className={`mb-4 p-3 rounded-md flex items-center gap-2 ${
          simulationResult === 'success' ? 'bg-profit/20 text-profit' : 'bg-loss/20 text-loss'
        }`}>
          {simulationResult === 'success' ? (
            <>
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Simulation passed - Ready to execute</span>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Simulation failed - Trade would revert</span>
            </>
          )}
        </div>
      )}

      {/* Execution Success */}
      {executed && (
        <div className="mb-4 p-3 rounded-md bg-profit/20 text-profit flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Trade executed successfully! Profit: ${(alert.netProfit * 0.98).toFixed(2)}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-2">
        {!executed && (
          <>
            <button
              onClick={handleSimulate}
              disabled={isSimulating || isExpired}
              className="flex-1 px-4 py-2 bg-warning/20 text-warning hover:bg-warning/30 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSimulating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Simulating...
                </>
              ) : (
                'Simulate First'
              )}
            </button>
            <ExecuteButton
              onClick={handleExecute}
              disabled={!isProfitable || isExpired || isExecuting || simulationResult === 'failed'}
              isExecuting={isExecuting}
              isProfitable={isProfitable}
            />
          </>
        )}
        <button className="px-4 py-2 bg-surface hover:bg-surface/80 rounded-md transition-colors flex items-center justify-center gap-2">
          <Bookmark className="w-4 h-4" />
          <span className="hidden sm:inline">Save</span>
        </button>
        {executed && (
          <button className="flex-1 px-4 py-2 bg-accent/20 text-accent hover:bg-accent/30 rounded-md font-medium transition-colors flex items-center justify-center gap-2">
            <Share2 className="w-4 h-4" />
            Share Win
          </button>
        )}
      </div>

      {/* Expiry Timer */}
      {!isExpired && (
        <div className="mt-3 text-xs text-textMuted text-center">
          Expires in {Math.floor((new Date(alert.expiresAt).getTime() - Date.now()) / 1000)}s
        </div>
      )}
    </div>
  );
}