import React from 'react';
import { Card } from './Card';
import { TrendingUp, TrendingDown, Circle } from 'lucide-react';

interface Account {
  id: string;
  name: string;
  broker: string;
  balance: number;
  equity: number;
  profitLoss: number;
  status: 'active' | 'inactive';
}

export const AccountsSection: React.FC = () => {
  const accounts: Account[] = [
    {
      id: '1',
      name: 'Main Trading',
      broker: 'MetaTrader 5',
      balance: 15000,
      equity: 15847,
      profitLoss: 5.65,
      status: 'active'
    },
    {
      id: '2',
      name: 'Scalping Account',
      broker: 'cTrader',
      balance: 8000,
      equity: 7650,
      profitLoss: -4.38,
      status: 'active'
    },
    {
      id: '3',
      name: 'Conservative',
      broker: 'MetaTrader 4',
      balance: 25000,
      equity: 26120,
      profitLoss: 4.48,
      status: 'active'
    },
    {
      id: '4',
      name: 'Demo Account',
      broker: 'MetaTrader 5',
      balance: 100000,
      equity: 98450,
      profitLoss: -1.55,
      status: 'inactive'
    },
    {
      id: '5',
      name: 'High Risk',
      broker: 'NinjaTrader',
      balance: 5000,
      equity: 5890,
      profitLoss: 17.8,
      status: 'active'
    },
    {
      id: '6',
      name: 'Backup Account',
      broker: 'TradingView',
      balance: 12000,
      equity: 11750,
      profitLoss: -2.08,
      status: 'inactive'
    }
  ];

  const AccountCard: React.FC<{ account: Account }> = ({ account }) => {
    const isProfit = account.profitLoss > 0;
    
    return (
      <Card hover className="p-6 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-white text-lg">{account.name}</h3>
            <p className="text-sm text-gray-400">{account.broker}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Circle 
              className={`w-3 h-3 ${
                account.status === 'active' ? 'text-yellow-400 fill-current' : 'text-gray-500 fill-current'
              }`} 
            />
            <span 
              className={`
                px-3 py-1 text-xs font-medium rounded-full border
                ${account.status === 'active' 
                  ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' 
                  : 'bg-gray-600/50 text-gray-400 border-gray-500/30'
                }
              `}
            >
              {account.status}
            </span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">Balance:</span>
            <span className="font-semibold text-white">${account.balance.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-400">Equity:</span>
            <span className="font-semibold text-white">${account.equity.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-400">P&L:</span>
            <div className="flex items-center space-x-1">
              <span 
                className={`font-semibold ${isProfit ? 'text-yellow-400' : 'text-red-400'}`}
              >
                {isProfit ? '+' : ''}{account.profitLoss.toFixed(2)}%
              </span>
              {isProfit ? 
                <TrendingUp className="w-4 h-4 text-yellow-400" /> : 
                <TrendingDown className="w-4 h-4 text-red-400" />
              }
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-white mb-6">Connected Accounts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {accounts.map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>
    </div>
  );
};