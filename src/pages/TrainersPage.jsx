import { useState, useMemo } from 'react';
import { Search, Filter, MessageCircle, Star, MapPin, Award, Calendar, ChevronLeft, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { trainers, locations } from '../data/mockData';
import { TrainerFilters } from '../components/TrainerComponents';
import { ChatScreen } from '../components/ChatComponents';
import { Header } from '../components/Navigation';
import { BookingModal } from '../components/BookingComponents';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

export function TrainersPage() {
  const { setSelectedTrainer, setCurrentView } = useApp();
  const [selectedTrainerForChat, setSelectedTrainerForChat] = useState(null);
  const [selectedTrainerForBooking, setSelectedTrainerForBooking] = useState(null);
  const [selectedTrainerDetail, setSelectedTrainerDetail] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    specialization: 'all',
    price: 'all',
    rating: 'all'
  });

  const filteredTrainers = useMemo(() => {
    return trainers.filter(trainer => {
      if (searchQuery && !trainer.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (filters.specialization !== 'all' && trainer.specialization !== filters.specialization) {
        return false;
      }
      if (filters.price === 'budget' && trainer.price > 2000) return false;
      if (filters.price === 'medium' && (trainer.price < 2000 || trainer.price > 2500)) return false;
      if (filters.price === 'premium' && trainer.price < 2500) return false;
      if (filters.rating === '4.5' && trainer.rating < 4.5) return false;
      if (filters.rating === '4.0' && trainer.rating < 4.0) return false;
      return true;
    });
  }, [searchQuery, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleChatClick = (trainer, e) => {
    e.stopPropagation();
    setSelectedTrainerForChat(trainer);
  };

  const handleBookClick = (trainer, e) => {
    e.stopPropagation();
    setSelectedTrainerForBooking(trainer);
    const nearestLocation = locations.find(l => l.district === trainer.districts[0]) || locations[0];
    setShowBookingModal(true);
  };

  if (selectedTrainerForChat) {
    return (
      <ChatScreen 
        trainer={selectedTrainerForChat} 
        onBack={() => setSelectedTrainerForChat(null)} 
      />
    );
  }

  if (selectedTrainerDetail) {
    return (
      <TrainerDetail 
        trainer={selectedTrainerDetail}
        onBack={() => setSelectedTrainerDetail(null)}
        onChat={() => setSelectedTrainerForChat(selectedTrainerDetail)}
        onBook={() => {
          setSelectedTrainerForBooking(selectedTrainerDetail);
          setShowBookingModal(true);
        }}
      />
    );
  }

  return (
    <div>
      <Header title="Тренеры" showNotifications={false} />

      {/* Search */}
      <div style={{ padding: '16px', paddingBottom: '8px' }}>
        <div style={{ position: 'relative' }}>
          <Search 
            size={20} 
            color="var(--text-muted)" 
            style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} 
          />
          <input
            type="text"
            placeholder="Поиск тренера..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 16px 14px 48px',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontSize: '15px',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Filters */}
      <TrainerFilters filters={filters} onFilterChange={handleFilterChange} />

      {/* Results count */}
      <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          {filteredTrainers.length} тренеров
        </span>
      </div>

      {/* Trainers List */}
      <div style={{ padding: '0 16px 100px' }}>
        {filteredTrainers.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <div className="empty-state-title">Тренеры не найдены</div>
            <div className="empty-state-text">
              Попробуйте изменить параметры фильтра
            </div>
          </div>
        ) : (
          filteredTrainers.map(trainer => (
            <div key={trainer.id}>
              <div onClick={() => setSelectedTrainerDetail(trainer)} style={{ cursor: 'pointer' }}>
                <div className="trainer-card">
                  <img src={trainer.photo} alt={trainer.name} className="trainer-photo" />
                  <div className={`trainer-status ${trainer.status}`} />
                  <div className="trainer-info">
                    <div className="trainer-name">{trainer.name}</div>
                    <div className="trainer-specialty">
                      🤸 {trainer.specialization}
                    </div>
                    <div className="trainer-rating">
                      <Star className="star" size={14} fill="#FFC107" />
                      <span>{trainer.rating}</span>
                      <span>• {trainer.reviews} отзывов</span>
                    </div>
                    <div className="trainer-location">
                      <MapPin size={12} />
                      <span>{trainer.districts.join(', ')}</span>
                    </div>
                  </div>
                  <div className="trainer-price">{trainer.price} ₽</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '-4px', marginBottom: '16px', marginLeft: '4px', marginRight: '4px' }}>
                <button 
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                  onClick={(e) => handleChatClick(trainer, e)}
                >
                  <MessageCircle size={18} />
                  Чат
                </button>
                <button 
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={(e) => handleBookClick(trainer, e)}
                >
                  Забронировать
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedTrainerForBooking && (
        <BookingModal
          trainer={selectedTrainerForBooking}
          location={locations[0]}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedTrainerForBooking(null);
          }}
        />
      )}
    </div>
  );
}

function TrainerDetail({ trainer, onBack, onChat, onBook }) {
  const nearestLocation = locations.find(l => l.district === trainer.districts[0]) || locations[0];

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Header with Photo */}
      <div style={{ position: 'relative' }}>
        <button 
          className="icon-btn"
          onClick={onBack}
          style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 10, background: 'rgba(255,255,255,0.9)' }}
        >
          <ChevronLeft size={24} />
        </button>
        <img 
          src={trainer.photo} 
          alt={trainer.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
          padding: '20px',
          color: 'white'
        }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>{trainer.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', opacity: 0.9 }}>
            <span>🤸 {trainer.specialization}</span>
            <span>•</span>
            <span>{trainer.experience} лет опыта</span>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div style={{ padding: '16px' }}>
        {/* Stats */}
        <div className="card" style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary-color)' }}>{trainer.rating}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Рейтинг</div>
          </div>
          <div style={{ width: '1px', background: 'var(--border-color)' }} />
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary-color)' }}>{trainer.reviews}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Отзывов</div>
          </div>
          <div style={{ width: '1px', background: 'var(--border-color)' }} />
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary-color)' }}>{trainer.experience}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Лет опыта</div>
          </div>
        </div>

        {/* About */}
        <div className="card">
          <div className="card-title">О тренере</div>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
            {trainer.description}
          </p>
        </div>

        {/* Certificates */}
        <div className="card">
          <div className="card-title">
            <Award size={20} />
            Сертификаты
          </div>
          <div className="certificates-list">
            {trainer.certificates.map((cert, i) => (
              <div key={i} className="certificate-badge">
                <Award size={14} />
                {cert}
              </div>
            ))}
          </div>
        </div>

        {/* Districts */}
        <div className="card">
          <div className="card-title">
            <MapPin size={20} />
            Районы работы
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {trainer.districts.map((district, i) => (
              <span 
                key={i}
                style={{ 
                  padding: '6px 12px', 
                  borderRadius: '8px', 
                  backgroundColor: 'var(--bg-secondary)',
                  fontSize: '13px',
                  color: 'var(--text-secondary)'
                }}
              >
                {district}
              </span>
            ))}
          </div>
        </div>

        {/* Available Slots */}
        <div className="card">
          <div className="card-title">
            <Calendar size={20} />
            Ближайшие слоты
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {trainer.availableSlots.slice(0, 4).map((slot, i) => (
              <div 
                key={i}
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  borderRadius: '8px',
                  backgroundColor: slot.available ? 'var(--bg-secondary)' : 'rgba(244, 67, 54, 0.1)',
                  opacity: slot.available ? 1 : 0.6
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Calendar size={18} color="var(--text-secondary)" />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600' }}>
                      {format(new Date(slot.date), 'd MMMM', { locale: ru })}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {format(new Date(slot.date), 'EEEE', { locale: ru })}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={16} color="var(--text-secondary)" />
                  <span style={{ fontWeight: '600' }}>{slot.time}</span>
                  {slot.available ? (
                    <span style={{ color: 'var(--success-color)', fontSize: '12px' }}>✓ Свободен</span>
                  ) : (
                    <span style={{ color: 'var(--error-color)', fontSize: '12px' }}>✗ Занят</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="card">
          <div className="card-title">
            💰 Стоимость тренировок
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px' }}>
              <span>60 минут</span>
              <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>{trainer.price} ₽</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px' }}>
              <span>90 минут</span>
              <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>{trainer.price90} ₽</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-secondary)', borderRadius: '8px' }}>
              <span>120 минут</span>
              <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>{trainer.price120} ₽</span>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="card">
          <div className="card-title">
            ⭐ Отзывы ({trainer.reviews})
          </div>
          {trainer.reviewsList.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <span className="review-author">{review.clientName}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {format(new Date(review.date), 'd MMM', { locale: ru })}
                  </span>
                  <div style={{ color: '#FFC107' }}>
                    {'⭐'.repeat(review.rating)}
                  </div>
                </div>
              </div>
              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div style={{
        position: 'fixed',
        bottom: 'var(--bottom-nav-height)',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '480px',
        padding: '16px',
        display: 'flex',
        gap: '12px',
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-color)',
        boxSizing: 'border-box'
      }}>
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onChat}>
          <MessageCircle size={18} />
          Написать
        </button>
        <button className="btn btn-primary" style={{ flex: 2 }} onClick={onBook}>
          Забронировать за {Math.floor(trainer.price / 2)} ₽
        </button>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          trainer={trainer}
          location={nearestLocation}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </div>
  );
}
