import { useState } from 'react';
import { 
  User, Settings, Bell, CreditCard, HelpCircle, LogOut, 
  Trophy, Activity, TrendingUp, Target, Calendar, Star,
  DollarSign, Users as UsersIcon, CheckCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { currentUser, currentTrainer, progressData, trainerStats } from '../data/mockData';
import { Header } from '../components/Navigation';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

export function ProfilePage() {
  const { theme, toggleTheme } = useApp();
  const [isTrainerView, setIsTrainerView] = useState(false);
  const user = isTrainerView ? currentTrainer : currentUser;

  const menuItems = isTrainerView ? [
    { icon: Calendar, label: 'Мой календарь', badge: '3 сегодня' },
    { icon: DollarSign, label: 'Финансы', value: `${user.balance.toLocaleString()} ₽` },
    { icon: UsersIcon, label: 'Мои клиенты', value: user.stats.activeClients },
    { icon: Star, label: 'Отзывы', value: `${user.rating} (${user.reviews})` },
    { icon: Target, label: 'Цели и статистика' },
    { icon: Settings, label: 'Настройки профиля' },
  ] : [
    { icon: Calendar, label: 'Мои тренировки', badge: '2 предстоящих' },
    { icon: CreditCard, label: 'Платежи', value: `${user.balance.toLocaleString()} ₽` },
    { icon: Trophy, label: 'Достижения', value: '12' },
    { icon: Target, label: 'Цели тренировок' },
    { icon: Bell, label: 'Уведомления', badge: '3' },
    { icon: Settings, label: 'Настройки' },
    { icon: HelpCircle, label: 'Помощь и поддержка' },
  ];

  return (
    <div>
      <Header title="Профиль" />

      {/* Profile Header */}
      <div className="profile-header">
        <img src={user.photo} alt={user.name} className="profile-photo" />
        <h2 className="profile-name">{user.name}</h2>
        <p className="profile-email">{user.email}</p>
        
        {/* Trainer/Client Toggle */}
        <div style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
          <button
            onClick={() => setIsTrainerView(false)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: 'none',
              backgroundColor: !isTrainerView ? 'white' : 'rgba(255,255,255,0.2)',
              color: !isTrainerView ? '#667eea' : 'white',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            Клиент
          </button>
          <button
            onClick={() => setIsTrainerView(true)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: 'none',
              backgroundColor: isTrainerView ? 'white' : 'rgba(255,255,255,0.2)',
              color: isTrainerView ? '#667eea' : 'white',
              fontWeight: '600',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            Тренер
          </button>
        </div>
      </div>

      {isTrainerView ? (
        /* Trainer Dashboard */
        <TrainerDashboard trainer={currentTrainer} stats={trainerStats} />
      ) : (
        /* Client Dashboard */
        <ClientDashboard user={currentUser} />
      )}

      {/* Menu Items */}
      <div className="profile-section">
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="profile-menu-item">
                <div className="profile-menu-icon">
                  <Icon size={20} />
                </div>
                <span className="profile-menu-text">{item.label}</span>
                {item.badge && (
                  <span style={{ 
                    backgroundColor: 'var(--primary-color)', 
                    color: 'white',
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontWeight: '600'
                  }}>
                    {item.badge}
                  </span>
                )}
                {item.value && (
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    {item.value}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Theme Toggle */}
      <div className="profile-section">
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="profile-menu-item" onClick={toggleTheme}>
            <div className="profile-menu-icon">
              {theme === 'light' ? '🌙' : '☀️'}
            </div>
            <span className="profile-menu-text">
              {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
            </span>
          </div>
          <div className="profile-menu-item" style={{ color: 'var(--error-color)' }}>
            <div className="profile-menu-icon" style={{ color: 'var(--error-color)' }}>
              <LogOut size={20} />
            </div>
            <span className="profile-menu-text" style={{ color: 'var(--error-color)' }}>
              Выйти из аккаунта
            </span>
          </div>
        </div>
      </div>

      {/* App Version */}
      <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '12px' }}>
        FitOutdoor v1.0.0 MVP
      </div>
    </div>
  );
}

function ClientDashboard({ user }) {
  return (
    <>
      {/* Stats Grid */}
      <div style={{ padding: '16px' }}>
        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={20} color="var(--primary-color)" />
          Ваш прогресс
        </h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{user.stats.totalWorkouts}</div>
            <div className="stat-label">Тренировки</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{(user.stats.caloriesBurned / 1000).toFixed(1)}K</div>
            <div className="stat-label">Ккал сожжено</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{Math.floor(user.stats.activeMinutes / 60)}ч</div>
            <div className="stat-label">Активность</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{(user.stats.moneySpent / 1000).toFixed(0)}K</div>
            <div className="stat-label">Потрачено ₽</div>
          </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div style={{ padding: '0 16px 16px' }}>
        <div className="card">
          <h4 style={{ marginBottom: '16px' }}>Активность за неделю</h4>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px' }}>
            {progressData.slice(-7).map((day, index) => {
              const maxCalories = Math.max(...progressData.map(d => d.calories));
              const height = (day.calories / maxCalories) * 100;
              return (
                <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div 
                    style={{ 
                      width: '100%',
                      height: `${height}%`,
                      backgroundColor: index === progressData.length - 1 ? 'var(--primary-color)' : 'var(--primary-light)',
                      borderRadius: '4px 4px 0 0',
                      minHeight: '8px'
                    }}
                  />
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {format(new Date(day.date), 'EEE', { locale: ru })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Goals */}
      <div style={{ padding: '0 16px 16px' }}>
        <div className="card">
          <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Target size={18} />
            Цели на месяц
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <GoalProgress label="Тренировки" current={18} target={20} unit="занятий" />
            <GoalProgress label="Калории" current={14500} target={20000} unit="ккал" />
            <GoalProgress label="Активность" current={42} target={60} unit="часов" />
          </div>
        </div>
      </div>
    </>
  );
}

function GoalProgress({ label, current, target, unit }) {
  const percentage = Math.round((current / target) * 100);
  
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontSize: '14px' }}>{label}</span>
        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          {current} / {target} {unit}
        </span>
      </div>
      <div style={{ height: '8px', backgroundColor: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
        <div 
          style={{ 
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: percentage >= 80 ? 'var(--success-color)' : percentage >= 50 ? 'var(--warning-color)' : 'var(--primary-color)',
            borderRadius: '4px',
            transition: 'width 0.3s'
          }}
        />
      </div>
    </div>
  );
}

function TrainerDashboard({ trainer, stats }) {
  return (
    <>
      {/* Stats Grid */}
      <div style={{ padding: '16px' }}>
        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrendingUp size={20} color="var(--primary-color)" />
          Моя статистика
        </h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{trainer.stats.totalWorkouts}</div>
            <div className="stat-label">Проведено</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{(trainer.stats.totalEarnings / 1000).toFixed(0)}K</div>
            <div className="stat-label">Заработано ₽</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{trainer.stats.activeClients}</div>
            <div className="stat-label">Клиентов</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{trainer.stats.completionRate}%</div>
            <div className="stat-label">Завершено</div>
          </div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div style={{ padding: '0 16px 16px' }}>
        <div className="card">
          <h4 style={{ marginBottom: '16px' }}>Загрузка по дням</h4>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px' }}>
            {stats.weeklyBookings.map((day, index) => {
              const maxBookings = Math.max(...stats.weeklyBookings.map(d => d.bookings));
              const height = (day.bookings / maxBookings) * 100;
              return (
                <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div 
                    style={{ 
                      width: '100%',
                      height: `${height}%`,
                      backgroundColor: index < 5 ? 'var(--primary-color)' : 'var(--secondary-color)',
                      borderRadius: '4px 4px 0 0',
                      minHeight: '8px'
                    }}
                  />
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {day.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div style={{ padding: '0 16px 16px' }}>
        <div className="card">
          <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} />
            Предстоящие сессии
          </h4>
          {stats.upcomingSessions.map((session, index) => (
            <div 
              key={session.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 0',
                borderBottom: index < stats.upcomingSessions.length - 1 ? '1px solid var(--border-color)' : 'none'
              }}
            >
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '600',
                color: 'var(--primary-color)'
              }}>
                {session.clientName.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600' }}>{session.clientName}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {session.location} • {format(new Date(session.date), 'HH:mm')}
                </div>
              </div>
              <div style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%',
                backgroundColor: session.status === 'confirmed' ? 'var(--success-color)' : 'var(--warning-color)'
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* Earnings Summary */}
      <div style={{ padding: '0 16px 16px' }}>
        <div className="card">
          <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign size={18} />
            Доходы по месяцам
          </h4>
          {stats.monthlyEarnings.map((month, index) => (
            <div 
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: index < stats.monthlyEarnings.length - 1 ? '1px solid var(--border-color)' : 'none'
              }}
            >
              <span>{month.month}</span>
              <span style={{ fontWeight: '600', color: 'var(--success-color)' }}>
                +{month.earnings.toLocaleString()} ₽
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
