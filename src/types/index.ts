export interface ArbAlert {
  id: string;
  tokenPair: string;
  buyDex: string;
  sellDex: string;
  spreadPercentage: number;
  estimatedProfit: number;
  gasEstimate: number;
  netProfit: number;
  expiresAt: string;
  status: 'active' | 'expired' | 'executed';
  detectedAt: string;
}

export interface User {
  fid: string;
  walletAddress: string;
  alertPreferences: {
    minSpread: number;
    maxGas: number;
    notifyChannels: string[];
  };
  subscriptionTier: 'free' | 'pro';
  totalProfitCaptured: number;
  executionCount: number;
  createdAt: string;
}

export interface ExecutedTrade {
  id: string;
  arbAlertId: string;
  txHash: string;
  actualProfit: number;
  gasPaid: number;
  executionTimeMs: number;
  successFee: number;
  status: 'pending' | 'success' | 'failed';
  executedAt: string;
}