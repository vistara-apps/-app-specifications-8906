import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Target, TrendingUp, Users, Settings } from 'lucide-react';
import Scanner from './components/Scanner';
import Leaderboard from './components/Leaderboard';
import Settings from './components/Settings';

type Tab = 'scanner' | 'leaderboard' | 'settings';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('scanner');

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-white/10 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-profit to-accent rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">ArbSniper</h1>
                <p className="text-xs text-textMuted hidden sm:block">Catch profitable spreads</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-white/10 bg-surface/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('scanner')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'scanner'
                  ? 'text-profit border-b-2 border-profit'
                  : 'text-textMuted hover:text-text'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Scanner</span>
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'leaderboard'
                  ? 'text-profit border-b-2 border-profit'
                  : 'text-textMuted hover:text-text'
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Leaderboard</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'settings'
                  ? 'text-profit border-b-2 border-profit'
                  : 'text-textMuted hover:text-text'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'scanner' && <Scanner />}
        {activeTab === 'leaderboard' && <Leaderboard />}
        {activeTab === 'settings' && <Settings />}
      </main>
    </div>
  );
}

export default App;