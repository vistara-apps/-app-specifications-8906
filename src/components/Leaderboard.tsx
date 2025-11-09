import { Trophy, TrendingUp, Award } from 'lucide-react';

const mockLeaders = [
  { rank: 1, address: '0x742d...4a2f', profit: 12450, trades: 89, winRate: 96 },
  { rank: 2, address: '0x8f3c...9b1e', profit: 9820, trades: 67, winRate: 94 },
  { rank: 3, address: '0x1a5d...7c4b', profit: 7340, trades: 54, winRate: 91 },
  { rank: 4, address: '0x9e2f...3d8a', profit: 5670, trades: 43, winRate: 88 },
  { rank: 5, address: '0x4b7a...6e2c', profit: 4230, trades: 38, winRate: 85 },
];

export default function Leaderboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-profit/20 to-accent/20 rounded-lg p-6 border border-profit/30">
        <div className="flex items-center gap-3 mb-2">
          <Trophy className="w-8 h-8 text-accent" />
          <h2 className="text-2xl font-bold">Weekly Leaderboard</h2>
        </div>
        <p className="text-textMuted">Top arbitrage hunters this week. Resets every Monday 00:00 UTC.</p>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-surface rounded-lg shadow-card border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg/50 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textMuted">Rank</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textMuted">Trader</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-textMuted">Profit</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-textMuted hidden sm:table-cell">Trades</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-textMuted hidden md:table-cell">Win Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {mockLeaders.map((leader) => (
                <tr key={leader.rank} className="hover:bg-bg/30 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      {leader.rank <= 3 ? (
                        <Award className={`w-5 h-5 ${
                          leader.rank === 1 ? 'text-accent' :
                          leader.rank === 2 ? 'text-textMuted' :
                          'text-warning'
                        }`} />
                      ) : (
                        <span className="text-textMuted font-semibold">#{leader.rank}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-mono text-sm">{leader.address}</div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="font-bold text-profit">${leader.profit.toLocaleString()}</div>
                  </td>
                  <td className="px-4 py-4 text-right hidden sm:table-cell">
                    <div className="text-textMuted">{leader.trades}</div>
                  </td>
                  <td className="px-4 py-4 text-right hidden md:table-cell">
                    <div className={`font-semibold ${
                      leader.winRate >= 90 ? 'text-profit' : 'text-textMuted'
                    }`}>
                      {leader.winRate}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Your Stats */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-white/10">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-profit" />
          Your Performance
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-textMuted mb-1">Your Rank</div>
            <div className="text-2xl font-bold">#12</div>
          </div>
          <div>
            <div className="text-sm text-textMuted mb-1">Total Profit</div>
            <div className="text-2xl font-bold text-profit">$2,340</div>
          </div>
          <div>
            <div className="text-sm text-textMuted mb-1">Trades</div>
            <div className="text-2xl font-bold">28</div>
          </div>
          <div>
            <div className="text-sm text-textMuted mb-1">Win Rate</div>
            <div className="text-2xl font-bold text-profit">89%</div>
          </div>
        </div>
      </div>
    </div>
  );
}