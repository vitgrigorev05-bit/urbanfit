import { createContext, useContext, useState, useMemo } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [currentView, setCurrentView] = useState('home');
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [chats, setChats] = useState({});
  const [userGoal, setUserGoal] = useState('сила');
  const [selectedDistrict, setSelectedDistrict] = useState('Центральный');
  const [notifications, setNotifications] = useState([]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const addBooking = (booking) => {
    const newBooking = { ...booking, id: Date.now() };
    setBookings(prev => [...prev, newBooking]);
    addNotification('Тренировка забронирована!', 'success');
  };

  const cancelBooking = (bookingId) => {
    setBookings(prev => prev.map(b => 
      b.id === bookingId ? { ...b, status: 'cancelled' } : b
    ));
    addNotification('Бронь отменена', 'info');
  };

  const sendMessage = (trainerId, message, sender = 'client') => {
    setChats(prev => ({
      ...prev,
      [trainerId]: [...(prev[trainerId] || []), {
        id: Date.now(),
        sender,
        text: message,
        timestamp: new Date()
      }]
    }));
  };

  const value = useMemo(() => ({
    theme,
    toggleTheme,
    currentView,
    setCurrentView,
    selectedTrainer,
    setSelectedTrainer,
    selectedLocation,
    setSelectedLocation,
    bookings,
    addBooking,
    cancelBooking,
    chats,
    sendMessage,
    userGoal,
    setUserGoal,
    selectedDistrict,
    setSelectedDistrict,
    notifications,
    addNotification
  }), [theme, currentView, selectedTrainer, selectedLocation, bookings, chats, userGoal, selectedDistrict, notifications]);

  return (
    <AppContext.Provider value={value}>
      <div data-theme={theme}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
