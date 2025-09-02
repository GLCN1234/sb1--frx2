import React, { useState } from 'react';
import { TrendingUp, Eye, EyeOff, User, Lock } from 'lucide-react';

interface LoginPageProps {
  onLogin: (username: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  const demoAccounts = [
    { username: 'admin', password: 'admin123', role: 'Administrator', description: 'Full access to all features' },
    { username: 'trader1', password: 'trader123', role: 'Senior Trader', description: 'Advanced trading permissions' },
    { username: 'demo', password: 'demo123', role: 'Demo User', description: 'Limited demo access' }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const account = demoAccounts.find(acc => acc.username === username && acc.password === password);
    if (account) {
      onLogin(username);
    } else {
      alert('Invalid credentials. Please use one of the demo accounts.');
    }
  };

  const handleDemoLogin = (demo: typeof demoAccounts[0]) => {
    setUsername(demo.username);
    setPassword(demo.password);
    setSelectedDemo(demo.username);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl mb-4 shadow-2xl">
            <TrendingUp className="w-10 h-10 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Forex Bot</h1>
          <p className="text-gray-400">Professional Trading Dashboard</p>
        </div>

        {/* Login Form */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8 mb-6">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-xl hover:from-yellow-500 hover:to-yellow-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Sign In
            </button>
          </form>
        </div>

        {/* Demo Accounts */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Demo Accounts</h3>
          <div className="space-y-3">
            {demoAccounts.map((demo) => (
              <button
                key={demo.username}
                onClick={() => handleDemoLogin(demo)}
                className={`w-full p-4 rounded-xl border transition-all text-left ${
                  selectedDemo === demo.username
                    ? 'border-yellow-500 bg-yellow-500/10'
                    : 'border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">{demo.username}</p>
                    <p className="text-sm text-gray-400">{demo.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-yellow-400 font-medium">{demo.password}</p>
                    <p className="text-xs text-gray-500">Click to use</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">{demo.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};