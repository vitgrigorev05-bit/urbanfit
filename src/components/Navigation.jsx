import { Home, Users, Calendar, User, Bell, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Header({ title, showNotifications = true }) {
  const { toggleTheme, theme } = useApp();

  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>
      <div className="header-actions">
        <button className="icon-btn" onClick={toggleTheme} title="Сменить тему">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        {showNotifications && (
          <button className="icon-btn" title="Уведомления">
            <Bell size={20} />
          </button>
        )}
      </div>
    </header>
  );
}

export function BottomNav() {
  const { currentView, setCurrentView } = useApp();

  const navItems = [
    { id: 'home', label: 'Главная', icon: Home },
    { id: 'trainers', label: 'Тренеры', icon: Users },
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
