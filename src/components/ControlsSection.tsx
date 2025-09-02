import React, { useState } from 'react';
import { Play, Square, AlertTriangle, Plus, Upload, X, Code } from 'lucide-react';
import { Card } from './Card';

export const ControlsSection: React.FC = () => {
  const [botRunning, setBotRunning] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [strategyName, setStrategyName] = useState('');
  const [strategyCode, setStrategyCode] = useState('');

  const handleBotToggle = () => {
    setBotRunning(!botRunning);
  };

  const handleKillSwitch = () => {
    setBotRunning(false);
    // Add kill switch logic here
  };

  const handleAddStrategy = () => {
    // Add strategy logic here
    console.log('Adding strategy:', { name: strategyName, code: strategyCode });
    setShowModal(false);
    setStrategyName('');
    setStrategyCode('');
  };

  return (
    <>
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-6">Bot Controls</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Start/Stop Bot */}
          <Card hover className="p-6 bg-gradient-to-br from-gray-800 to-gray-900">
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
                botRunning ? 'bg-yellow-500/20 border border-yellow-500/30' : 'bg-gray-700/50 border border-gray-600'
              }`}>
                {botRunning ? 
                  <Square className="w-8 h-8 text-yellow-400" /> : 
                  <Play className="w-8 h-8 text-gray-400" />
                }
              </div>
              <h3 className="font-semibold text-white mb-2">Trading Bot</h3>
              <button
                onClick={handleBotToggle}
                className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                  botRunning 
                    ? 'bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-xl' 
                    : 'bg-yellow-500 text-black hover:bg-yellow-400 shadow-lg hover:shadow-xl'
                }`}
              >
                {botRunning ? 'Stop Bot' : 'Start Bot'}
              </button>
              <p className={`text-xs mt-2 ${botRunning ? 'text-yellow-400' : 'text-gray-500'}`}>
                Status: {botRunning ? 'Running' : 'Stopped'}
              </p>
            </div>
          </Card>

          {/* Emergency Kill Switch */}
          <Card hover className="p-6 bg-gradient-to-br from-red-900/50 to-red-800/50 border-red-700/50">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600/20 border border-red-500/30 rounded-2xl mb-4">
                <AlertTriangle className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">Emergency Stop</h3>
              <button
                onClick={handleKillSwitch}
                className="w-full py-3 px-4 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Kill Switch
              </button>
              <p className="text-xs text-red-400 mt-2">
                Immediately stops all trading
              </p>
            </div>
          </Card>

          {/* Add New Strategy */}
          <Card hover className="p-6 bg-gradient-to-br from-gray-800 to-gray-900">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500/20 border border-yellow-500/30 rounded-2xl mb-4">
                <Plus className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">New Strategy</h3>
              <button
                onClick={() => setShowModal(true)}
                className="w-full py-3 px-4 bg-yellow-500 text-black rounded-xl font-medium hover:bg-yellow-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Add Strategy
              </button>
              <p className="text-xs text-gray-500 mt-2">
                Upload JSON config or code
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Strategy Upload Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gray-800 border-gray-700">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-yellow-500/20 border border-yellow-500/30 rounded-xl flex items-center justify-center">
                    <Code className="w-5 h-5 text-yellow-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Add New Strategy</h3>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-xl transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Strategy Name
                  </label>
                  <input
                    type="text"
                    value={strategyName}
                    onChange={(e) => setStrategyName(e.target.value)}
                    placeholder="Enter strategy name..."
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Strategy Configuration
                  </label>
                  <div className="border border-gray-600 rounded-xl overflow-hidden bg-gray-900">
                    <div className="bg-gray-800 px-4 py-3 border-b border-gray-600 flex items-center space-x-2">
                      <Upload className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-300">JSON Config or Code</span>
                    </div>
                    <textarea
                      value={strategyCode}
                      onChange={(e) => setStrategyCode(e.target.value)}
                      placeholder="Paste your strategy JSON configuration or code snippet here..."
                      rows={12}
                      className="w-full px-4 py-3 resize-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent border-0 outline-none font-mono text-sm bg-gray-900 text-gray-300 placeholder-gray-500"
                    />
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 pt-4">
                  <button
                    onClick={handleAddStrategy}
                    disabled={!strategyName.trim() || !strategyCode.trim()}
                    className="flex-1 py-3 px-4 bg-yellow-500 text-black rounded-xl font-medium hover:bg-yellow-400 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Add Strategy
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-3 px-4 border border-gray-600 text-gray-300 rounded-xl font-medium hover:bg-gray-700 hover:border-gray-500 transition-all duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};