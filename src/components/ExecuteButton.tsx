import { Zap, Loader2 } from 'lucide-react';

interface ExecuteButtonProps {
  onClick: () => void;
  disabled: boolean;
  isExecuting: boolean;
  isProfitable: boolean;
}

export default function ExecuteButton({ onClick, disabled, isExecuting, isProfitable }: ExecuteButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex-1 execute-button ${
        disabled ? 'disabled' : isProfitable ? 'ready' : 'simulating'
      } flex items-center justify-center gap-2`}
    >
      {isExecuting ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Executing...
        </>
      ) : (
        <>
          <Zap className="w-4 h-4" />
          Execute Trade
        </>
      )}
    </button>
  );
}