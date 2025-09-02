import React from 'react';
import { Bell, User, TrendingUp, LogOut } from 'lucide-react';
import { Card } from './Card';

interface NavbarProps {
  username: string;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ username, onLogout }) => {
  return (
    <Card className="mb-8 p-4 overflow-hidden">
      <div className="flex items-center justify-between min-w-0">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl shadow-lg">
            <TrendingUp className="w-7 h-7 text-black" />
          </div>
          <div className="min-w-0 flex-shrink">
            <h1 className="text-2xl font-bold text-white">Forex Bot</h1>
            <p className="text-sm text-gray-400 hidden sm:block">Professional Trading Platform</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
          <button className="relative p-2 sm:p-3 text-gray-400 hover:text-yellow-400 hover:bg-gray-700 rounded-xl transition-all duration-200">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></span>
          </button>
          
          <div className="flex items-center space-x-2 sm:space-x-3 pl-2 sm:pl-4 border-l border-gray-600">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-white capitalize">{username}</p>
              <p className="text-xs text-gray-400">Premium Account</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
              <User className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
            </div>
            <button
              onClick={onLogout}
              className="p-1.5 sm:p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded-xl transition-all duration-200"
              title="Logout"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};