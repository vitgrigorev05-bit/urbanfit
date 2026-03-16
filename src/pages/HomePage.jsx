import { useState, useMemo } from 'react';
import { Sparkles, MapPin, Target, TrendingUp, Calendar, Award, Zap, Cloud, CloudRain, CloudSun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { trainers, locations, districts, workoutGoals, mlWeights, weatherData, getAIRecommendations, currentUser } from '../data/mockData';
import { TrainerCard } from '../components/TrainerComponents';
import { BookingModal } from '../components/BookingComponents';
import { Header } from '../components/Navigation';

export function HomePage() {
  const { userGoal, setUserGoal, selectedDistrict, setSelectedDistrict, setSelectedTrainer, addNotification } = useApp();
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedTrainerForBooking, setSelectedTrainerForBooking] = useState(null);
  const [selectedLocationForBooking, setSelectedLocationForBooking] = useState(null);

  // ML-рекомендации тренеров и локаций
  const recommendations = useMemo(() => {
    return getAIRecommendations(
      { goals: [userGoal], preferredTime: 'утро', district: selectedDistrict },
      trainers,
      locations,
      weatherData.current
    );
  }, [userGoal, selectedDistrict]);

  const bestCombination = recommendations.bestCombination;

  const getMatchReasons = (trainer, location) => {
    const reasons = [];
    
    if (trainer.districts.includes(selectedDistrict)) {
      reasons.push(`📍 ${selectedDistrict}`);
    }
    
    const goalSpecialtyMap = {
      'похудение': ['функционалка', 'кроссфит', 'бег'],
      'набор': ['силовые', 'воркаут', 'функционалка'],
      'растяжка': ['йога', 'пилатес', 'стретчинг'],
      'выносливость': ['бег', 'кроссфит', 'функционалка'],
      'сила': ['силовые', 'воркаут'],
      'поддержание': ['функционалка', 'йога', 'пилатес']
    };
    
    if (goalSpecialtyMap[userGoal]?.includes(trainer.specialization)) {
      reasons.push(`🎯 Для цели "${userGoal}"`);
    }
    
    if (trainer.rating >= 4.8) {
      reasons.push(`⭐ Высокий рейтинг`);
    }
    
    if (trainer.status === 'online') {
      reasons.push(`🟢 Онлайн`);
    }

    if (location && location.safetyRating >= 9) {
      reasons.push(`🛡️ Безопасно`);
    }
    
    return reasons;
  };

  const handleBookTrainer = (trainer, location) => {
    setSelectedTrainerForBooking(trainer);
    setSelectedLocationForBooking(location || locations[0]);
    setShowBookingModal(true);
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny': return <CloudSun size={40} />;
      case 'cloudy': return <Cloud size={40} />;
      case 'rain': return <CloudRain size={40} />;
      default: return <CloudSun size={40} />;
    }
  };

  return (
    <div>
      <Header title="UrbanFit" />
      
      {/* Weather Widget */}
      <div style={{ padding: '16px' }}>
        <div className="weather-widget">
          <div className="weather-main">
            <div className="weather-icon">{getWeatherIcon(weatherData.current.condition)}</div>
            <div>
              <div className="weather-temp">{weatherData.current.temp}°C</div>
              <div className="weather-condition">{weatherData.current.conditionText}</div>
            </div>
          </div>
          <div className="weather-details">
            <div>💧 {weatherData.current.humidity}%</div>
            <div>💨 {weatherData.current.wind} м/с</div>
            <div>☀️ UV {weatherData.current.uvIndex}</div>
          </div>
        </div>
      </div>

      {/* Goal Selection */}
      <div style={{ padding: '0 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Target size={18} color="var(--text-secondary)" />
          <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Ваша цель</span>
        </div>
        <div className="onboarding-options" style={{ justifyContent: 'flex-start' }}>
          {workoutGoals.map(goal => (
            <button
              key={goal.id}
              onClick={() => setUserGoal(goal.id)}
              className={`onboarding-option ${userGoal === goal.id ? 'selected' : ''}`}
              style={{
                padding: '10px 18px',
                fontSize: '14px',
                background: userGoal === goal.id ? 'var(--primary-color)' : 'var(--bg-card)',
                color: userGoal === goal.id ? 'white' : 'var(--text-primary)',
                border: userGoal === goal.id ? 'none' : '1px solid var(--border-color)',
              }}
            >
              {goal.icon} {goal.name}
            </button>
          ))}
        </div>
      </div>

      {/* District Selection */}
      <div style={{ padding: '0 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <MapPin size={18} color="var(--text-secondary)" />
          <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Район</span>
        </div>
        <select
          value={selectedDistrict}
          onChange={(e) => setSelectedDistrict(e.target.value)}
          style={{
            width: '100%',
            padding: '14px 16px',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontSize: '15px',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          {districts.map(district => (
            <option key={district} value={district}>{district}</option>
          ))}
        </select>
      </div>

      {/* AI Best Combination */}
      {bestCombination && (
        <div className="ml-recommendations">
          <div className="ml-recommendations-title">
            <Sparkles size={20} />
            <span>Идеальная пара для вас</span>
            <span className="ml-badge">AI Match</span>
          </div>

          <div className="recommendation-card">
            <div className="recommendation-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '32px' }}>🏆</span>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '18px' }}>{bestCombination.trainer.name}</div>
                  <div style={{ fontSize: '14px', opacity: 0.9 }}>{bestCombination.trainer.specialization}</div>
                </div>
              </div>
              <div className="recommendation-match">
                {bestCombination.trainer.matchScore}% match
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <img 
                src={bestCombination.trainer.photo} 
                alt={bestCombination.trainer.name}
                style={{ width: '70px', height: '70px', borderRadius: '12px', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.3)' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                  <span>⭐</span>
                  <span style={{ fontSize: '14px' }}>{bestCombination.trainer.rating} ({bestCombination.trainer.reviews} отзывов)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                  <MapPin size={14} />
                  <span style={{ fontSize: '13px' }}>{bestCombination.location.name}</span>
                </div>
                <div style={{ fontSize: '18px', fontWeight: '700' }}>{bestCombination.trainer.price} ₽</div>
              </div>
            </div>

            <div className="recommendation-reasons">
              {getMatchReasons(bestCombination.trainer, bestCombination.location).map((reason, i) => (
                <span key={i} className="reason-chip">{reason}</span>
              ))}
            </div>

            <button
              className="btn"
              style={{ 
                width: '100%', 
                marginTop: '20px', 
                backgroundColor: 'white', 
                color: '#667eea',
                fontWeight: '700',
                fontSize: '16px'
              }}
              onClick={() => handleBookTrainer(bestCombination.trainer, bestCombination.location)}
            >
              <Zap size={20} />
              Забронировать за {Math.floor(bestCombination.trainer.price / 2)} ₽
            </button>
          </div>
        </div>
      )}

      {/* Top 3 Trainers */}
      <div style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600' }}>Топ тренеров для вас</h2>
          <button 
            className="icon-btn"
            style={{ fontSize: '13px', color: 'var(--primary-color)', width: 'auto', padding: '8px 16px', borderRadius: '20px' }}
            onClick={() => useApp().setCurrentView('trainers')}
          >
            Все →
          </button>
        </div>
        
        {recommendations.trainers.slice(0, 3).map((trainer, index) => (
          <div key={trainer.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '20px' }}>{index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}</span>
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)' }}>
                {trainer.matchScore}% совпадение
              </span>
            </div>
            <TrainerCard 
              trainer={trainer} 
              onClick={() => handleBookTrainer(trainer, null)}
            />
          </div>
        ))}
      </div>

      {/* User Stats */}
      <div style={{ padding: '16px' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <TrendingUp size={20} color="var(--primary-color)" />
            <span style={{ fontWeight: '600' }}>Ваш прогресс</span>
          </div>
          <div className="stats-grid" style={{ marginBottom: 0 }}>
            <div className="stat-card">
              <div className="stat-value">{currentUser.stats.totalWorkouts}</div>
              <div className="stat-label">Тренировки</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{(currentUser.stats.caloriesBurned / 1000).toFixed(1)}K</div>
              <div className="stat-label">Ккал</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{Math.floor(currentUser.stats.activeMinutes / 60)}ч</div>
              <div className="stat-label">Активность</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{currentUser.stats.weightLoss}</div>
              <div className="stat-label">Потеря кг</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Locations */}
      <div style={{ padding: '0 16px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={20} color="var(--primary-color)" />
            <span style={{ fontWeight: '600' }}>Площадки рядом</span>
          </div>
          <button 
            className="icon-btn"
            onClick={() => useApp().setCurrentView('locations')}
            style={{ fontSize: '13px', color: 'var(--primary-color)' }}
          >
            Все →
          </button>
        </div>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
          {recommendations.locations.slice(0, 3).map(location => (
            <div 
              key={location.id}
              style={{ 
                minWidth: '220px',
                backgroundColor: 'var(--bg-card)',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 2px 12px var(--shadow-color)',
                border: '1px solid var(--border-color)'
              }}
            >
              <img 
                src={location.photo} 
                alt={location.name}
                style={{ width: '100%', height: '120px', objectFit: 'cover' }}
              />
              <div style={{ padding: '12px' }}>
                <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '4px' }}>{location.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                  <span>🛡️ {location.safetyRating}/10</span>
                  <span>⭐ {location.rating}</span>
                </div>
                <div style={{ fontSize: '11px', color: location.crowdLevel === 'низкий' ? 'var(--success-color)' : 'var(--warning-color)', marginTop: '8px' }}>
                  👥 {location.crowdLevel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedTrainerForBooking && selectedLocationForBooking && (
        <BookingModal
          trainer={selectedTrainerForBooking}
          location={selectedLocationForBooking}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedTrainerForBooking(null);
            setSelectedLocationForBooking(null);
          }}
        />
      )}
    </div>
  );
}
