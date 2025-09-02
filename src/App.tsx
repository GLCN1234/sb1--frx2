import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { Navbar } from './components/Navbar';
import { DashboardCards } from './components/DashboardCards';
import { AccountsSection } from './components/AccountsSection';
import { ControlsSection } from './components/ControlsSection';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState('');

  const handleLogin = (username: string) => {
    setCurrentUser(username);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser('');
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Navbar username={currentUser} onLogout={handleLogout} />
        <DashboardCards />
        <AccountsSection />
        <ControlsSection />
      </div>
    </div>
  );
}

export default App;