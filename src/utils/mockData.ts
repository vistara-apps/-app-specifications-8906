import type { ArbAlert } from '../types';

const DEX_PAIRS = [
  { buy: 'Uniswap V3', sell: 'Aerodrome' },
  { buy: 'Aerodrome', sell: 'PancakeSwap' },
  { buy: 'PancakeSwap', sell: 'Uniswap V3' },
  { buy: 'BaseSwap', sell: 'Aerodrome' },
];

const TOKEN_PAIRS = [
  'ETH/USDC',
  'WETH/DAI',
  'USDC/USDT',
  'BASE/ETH',
  'cbETH/WETH',
];

export function generateMockAlerts(count: number): ArbAlert[] {
  return Array.from({ length: count }, (_, i) => {
    const dexPair = DEX_PAIRS[Math.floor(Math.random() * DEX_PAIRS.length)];
    const tokenPair = TOKEN_PAIRS[Math.floor(Math.random() * TOKEN_PAIRS.length)];
    const spreadPercentage = 0.5 + Math.random() * 4;
    const estimatedProfit = 10 + Math.random() * 200;
    const gasEstimate = 0.5 + Math.random() * 3;
    const netProfit = estimatedProfit - gasEstimate - (estimatedProfit * 0.003);
    
    return {
      id: `alert-${Date.now()}-${i}`,
      tokenPair,
      buyDex: dexPair.buy,
      sellDex: dexPair.sell,
      spreadPercentage,
      estimatedProfit,
      gasEstimate,
      netProfit,
      expiresAt: new Date(Date.now() + 30000).toISOString(),
      status: 'active',
      detectedAt: new Date().toISOString(),
    };
  });
}