import { useState, useMemo } from 'react';
import { Home, Users, Calendar, User, MapPin } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { HomePage } from './pages/HomePage';
import { TrainersPage } from './pages/TrainersPage';
import { SchedulePage } from './pages/SchedulePage';
import { ProfilePage } from './pages/ProfilePage';
import { LocationsPage } from './pages/LocationsPage';
import './styles/main.css';

function BottomNav() {
  const { currentView, setCurrentView } = useApp();

  const navItems = [
    { id: 'home', label: 'Главная', icon: Home },
    { id: 'trainers', label: 'Тренеры', icon: Users },
    { id: 'locations', label: 'Карта', icon: MapPin },
    { id: 'schedule', label: 'Расписание', icon: Calendar },
    { id: 'profile', label: 'Профиль', icon: User }
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map(item => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className={`nav-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => setCurrentView(item.id)}
          >
            <Icon size={24} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function MainContent() {
  const { currentView } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage />;
      case 'trainers':
        return <TrainersPage />;
      case 'locations':
        return <LocationsPage />;
      case 'schedule':
        return <SchedulePage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return renderView();
}

function AppContent() {
  return (
    <div className="app-container">
      <MainContent />
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
