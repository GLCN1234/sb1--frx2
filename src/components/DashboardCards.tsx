import React from 'react';
import { TrendingUp, TrendingDown, Activity, Target } from 'lucide-react';
import { Card } from './Card';

export const DashboardCards: React.FC = () => {
  const profitData = [65, 72, 68, 85, 91, 78, 95, 102, 88, 115, 125, 138];
  const equityData = [10000, 10500, 10200, 11000, 11800, 11200, 12500, 12100, 13000, 13800, 14200, 15000];

  const MiniChart: React.FC<{ data: number[]; color: string }> = ({ data, color }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = ((max - value) / (max - min)) * 40 + 10;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg className="w-24 h-12" viewBox="0 0 100 60">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
        />
        <polyline
          fill={`url(#gradient-${color})`}
          stroke="none"
          points={`0,60 ${points} 100,60`}
        />
      </svg>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Total Profit/Loss Card */}
      <Card hover className="p-6 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400 mb-1">Total Profit/Loss</p>
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold text-yellow-400">+24.7%</span>
              <TrendingUp className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-sm text-gray-500 mt-1">$3,847.50 profit this month</p>
          </div>
          <div className="text-yellow-400">
            <MiniChart data={profitData} color="#facc15" />
          </div>
        </div>
      </Card>

      {/* Equity Curve Card */}
      <Card hover className="p-6 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-gray-400 mb-1">Account Equity</p>
            <span className="text-3xl font-bold text-white">$15,000</span>
            <p className="text-sm text-gray-500 mt-1">+$5,000 from start</p>
          </div>
          <Activity className="w-8 h-8 text-yellow-400" />
        </div>
        <div className="text-yellow-400">
          <MiniChart data={equityData} color="#facc15" />
        </div>
      </Card>

      {/* Strategy Performance Card */}
      <Card hover className="p-6 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-gray-400 mb-1">Active Strategies</p>
            <span className="text-3xl font-bold text-white">3</span>
            <p className="text-sm text-gray-500 mt-1">73% avg win rate</p>
          </div>
          <Target className="w-8 h-8 text-yellow-400" />
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-300">Scalping Pro</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-yellow-400">89% WR</span>
              <span className="px-2 py-1 text-xs font-medium bg-yellow-500/20 text-yellow-400 rounded-full border border-yellow-500/30">Live</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-300">Trend Follow</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-yellow-400">67% WR</span>
              <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded-full border border-green-500/30">Active</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-300">Mean Revert</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-gray-400">63% WR</span>
              <span className="px-2 py-1 text-xs font-medium bg-gray-600/50 text-gray-400 rounded-full border border-gray-500/30">Shadow</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};