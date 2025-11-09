import { Flame } from 'lucide-react';

interface GasIndicatorProps {
  gasEstimate: number;
}

export default function GasIndicator({ gasEstimate }: GasIndicatorProps) {
  const getLevel = () => {
    if (gasEstimate < 1) return 'low';
    if (gasEstimate < 2) return 'medium';
    return 'high';
  };

  const level = getLevel();

  return (
    <div className={`gas-indicator ${level}`}>
      <Flame className="w-4 h-4" />
      <span className="font-mono font-semibold">${gasEstimate.toFixed(2)}</span>
    </div>
  );
}