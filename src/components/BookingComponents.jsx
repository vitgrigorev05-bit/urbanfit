import { useState } from 'react';
import { X, MapPin, Clock, Calendar, Shield, Check, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

export function BookingModal({ trainer, location, onClose }) {
  const { addBooking, addNotification } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [step, setStep] = useState(1);

  const timeSlots = [
    '07:00', '08:00', '09:00', '10:00', '11:00',
    '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  const upcomingDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date;
  });

  const getPrice = () => {
    if (selectedDuration === 60) return trainer.price;
    if (selectedDuration === 90) return trainer.price90 || Math.floor(trainer.price * 1.4);
    return trainer.price120 || Math.floor(trainer.price * 1.7);
  };

  const handleBook = () => {
    if (!selectedTime) {
      addNotification('Выберите время тренировки', 'warning');
      return;
    }

    const [hours, minutes] = selectedTime.split(':');
    const bookingDate = new Date(selectedDate);
    bookingDate.setHours(parseInt(hours), parseInt(minutes));

    const price = getPrice();
    const booking = {
      trainerId: trainer.id,
      trainerName: trainer.name,
      trainerPhoto: trainer.photo,
      locationId: location.id,
      locationName: location.name,
      locationAddress: location.address,
      date: bookingDate,
      duration: selectedDuration,
      price: price,
      status: 'confirmed',
      paymentStatus: 'escrow',
      paidAmount: Math.floor(price / 2),
      remainingAmount: price - Math.floor(price / 2)
    };

    addBooking(booking);
    setStep(3);
  };

  if (step === 3) {
    const price = getPrice();
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div style={{ textAlign: 'center', padding: '24px' }}>
            <div style={{ 
              width: '100px', 
              height: '100px', 
              borderRadius: '50%', 
              background: 'var(--primary-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              boxShadow: '0 8px 24px rgba(76, 175, 80, 0.4)'
            }}>
              <Check size={50} color="white" />
            </div>
            <h2 style={{ marginBottom: '8px', fontSize: '24px' }}>Бронь подтверждена!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '15px' }}>
              Тренировка с {trainer.name} забронирована
            </p>
            
            <div className="card" style={{ textAlign: 'left', marginBottom: '24px', background: 'var(--bg-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <img src={trainer.photo} alt={trainer.name} style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover', border: '2px solid var(--border-color)' }} />
                <div>
                  <div style={{ fontWeight: '600', fontSize: '16px' }}>{trainer.name}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{trainer.specialization}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '14px' }}>
                <Calendar size={16} color="var(--text-secondary)" />
                <span>{format(selectedDate, 'EEEE, d MMMM yyyy', { locale: ru })}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '14px' }}>
                <Clock size={16} color="var(--text-secondary)" />
                <span>{selectedTime} • {selectedDuration} мин</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontSize: '14px' }}>
                <MapPin size={16} color="var(--text-secondary)" />
                <span>{location.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{location.address}</span>
              </div>
            </div>

            <div className="escrow-badge" style={{ marginBottom: '24px' }}>
              <Shield size={14} />
              Оплата через эскроу • {Math.floor(price / 2)}₽ предоплата
            </div>

            <button className="btn btn-primary btn-block btn-large" onClick={onClose}>
              Отлично!
            </button>
          </div>
        </div>
      </div>
    );
  }

  const price = getPrice();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Бронирование тренировки</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Progress Steps */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {[1, 2].map(s => (
            <div 
              key={s}
              style={{ 
                flex: 1, 
                height: '4px', 
                background: s <= step ? 'var(--primary-gradient)' : 'var(--bg-secondary)',
                borderRadius: '2px',
                transition: 'all 0.3s'
              }}
            />
          ))}
        </div>

        {step === 1 && (
          <>
            {/* Duration Selection */}
            <h3 style={{ marginBottom: '12px', fontSize: '16px' }}>Длительность</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '24px' }}>
              {[
                { duration: 60, label: '60 мин', price: trainer.price },
                { duration: 90, label: '90 мин', price: trainer.price90 || Math.floor(trainer.price * 1.4) },
                { duration: 120, label: '120 мин', price: trainer.price120 || Math.floor(trainer.price * 1.7) }
              ].map(opt => (
                <button
                  key={opt.duration}
                  onClick={() => setSelectedDuration(opt.duration)}
                  style={{
                    padding: '14px 10px',
                    borderRadius: '12px',
                    border: selectedDuration === opt.duration ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                    backgroundColor: selectedDuration === opt.duration ? 'rgba(76, 175, 80, 0.1)' : 'var(--bg-card)',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '4px' }}>{opt.label}</div>
                  <div style={{ fontSize: '12px', color: 'var(--primary-color)', fontWeight: '600' }}>{opt.price} ₽</div>
                </button>
              ))}
            </div>

            {/* Date Selection */}
            <h3 style={{ marginBottom: '12px', fontSize: '16px' }}>Выберите дату</h3>
            <div className="date-picker">
              {upcomingDates.map((date, index) => (
                <button
                  key={index}
                  className={`date-item ${selectedDate.toDateString() === date.toDateString() ? 'selected' : ''}`}
                  onClick={() => setSelectedDate(date)}
                >
                  <div className="date-day">{format(date, 'EEE', { locale: ru })}</div>
                  <div className="date-number">{format(date, 'd')}</div>
                </button>
              ))}
            </div>

            {/* Time Selection */}
            <h3 style={{ marginBottom: '12px', fontSize: '16px' }}>Выберите время</h3>
            <div className="time-slots">
              {timeSlots.map(time => (
                <button
                  key={time}
                  className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <button 
              className="btn btn-primary btn-block btn-large"
              style={{ marginTop: '24px' }}
              onClick={() => setStep(2)}
              disabled={!selectedTime}
            >
              Продолжить
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h3 style={{ marginBottom: '16px', fontSize: '16px' }}>Подтверждение</h3>
            
            <div className="card" style={{ background: 'var(--bg-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <img src={trainer.photo} alt={trainer.name} style={{ width: '50px', height: '50px', borderRadius: '10px', objectFit: 'cover' }} />
                <div>
                  <div style={{ fontWeight: '600' }}>{trainer.name}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{trainer.specialization}</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '14px' }}>
                <Calendar size={16} color="var(--text-secondary)" />
                <span>{format(selectedDate, 'EEEE, d MMMM yyyy', { locale: ru })}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '14px' }}>
                <Clock size={16} color="var(--text-secondary)" />
                <span>{selectedTime} • {selectedDuration} минут</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <MapPin size={16} color="var(--text-secondary)" />
                <span>{location.name}</span>
              </div>
            </div>

            <div className="payment-summary">
              <div className="payment-row">
                <span>Стоимость тренировки ({selectedDuration} мин)</span>
                <span>{price} ₽</span>
              </div>
              <div className="payment-row">
                <span>Предоплата (50%)</span>
                <span style={{ color: 'var(--error-color)' }}>-{Math.floor(price / 2)} ₽</span>
              </div>
              <div className="payment-row">
                <span>Оплата после тренировки</span>
                <span>{price - Math.floor(price / 2)} ₽</span>
              </div>
              <div className="payment-row total">
                <span>Итого к оплате сейчас</span>
                <span>{Math.floor(price / 2)} ₽</span>
              </div>
            </div>

            <div className="escrow-badge" style={{ marginBottom: '24px', width: 'fit-content' }}>
              <Shield size={14} />
              Безопасная оплата через эскроу
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                className="btn btn-secondary"
                style={{ flex: 1 }}
                onClick={() => setStep(1)}
              >
                Назад
              </button>
              <button 
                className="btn btn-primary"
                style={{ flex: 2 }}
                onClick={handleBook}
              >
                <CreditCard size={18} />
                Оплатить {Math.floor(price / 2)} ₽
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function BookingCard({ booking, onCancel }) {
  const { addNotification } = useApp();

  const formatDateTime = (date) => {
    const d = new Date(date);
    return {
      date: format(d, 'd MMMM yyyy', { locale: ru }),
      time: format(d, 'HH:mm'),
      weekday: format(d, 'EEEE', { locale: ru })
    };
  };

  const { date, time, weekday } = formatDateTime(booking.date);

  const handleCancel = () => {
    if (window.confirm('Отменить бронирование? Средства будут возвращены на счет.')) {
      onCancel(booking.id);
    }
  };

  return (
    <div className={`booking-card ${booking.status === 'completed' ? '' : 'upcoming'}`}>
      <div className="booking-header">
        <img src={booking.trainerPhoto} alt={booking.trainerName} className="booking-trainer-photo" />
        <div className="booking-details">
          <div className="booking-trainer-name">{booking.trainerName}</div>
          <div className="booking-location">
            <MapPin size={12} />
            {booking.locationName}
          </div>
        </div>
        <span className={`booking-status ${booking.status}`}>
          {booking.status === 'confirmed' && '✓ Подтверждено'}
          {booking.status === 'pending' && '⏳ Ожидает'}
          {booking.status === 'cancelled' && '✕ Отменено'}
          {booking.status === 'completed' && '✓ Завершено'}
        </span>
      </div>
      
      <div className="booking-time">
        <Calendar size={16} color="var(--text-secondary)" />
        <span>{weekday}, {date}</span>
      </div>
      <div className="booking-time" style={{ marginTop: '-8px', marginBottom: '12px' }}>
        <Clock size={16} color="var(--text-secondary)" />
        <span>{time} • {booking.duration} мин</span>
      </div>

      {booking.paymentStatus === 'escrow' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', padding: '10px', backgroundColor: 'rgba(33, 150, 243, 0.05)', borderRadius: '8px' }}>
          <Shield size={16} color="var(--info-color)" />
          <span style={{ fontSize: '12px', color: 'var(--info-color)' }}>
            {booking.paidAmount}₽ в эскроу • {booking.remainingAmount || booking.price - booking.paidAmount}₽ после тренировки
          </span>
        </div>
      )}

      {booking.status !== 'cancelled' && booking.status !== 'completed' && (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => {}}>
            Написать
          </button>
          <button className="btn btn-secondary" style={{ flex: 1, color: 'var(--error-color)' }} onClick={handleCancel}>
            Отменить
          </button>
        </div>
      )}

      {booking.status === 'completed' && (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => {}}>
            Написать отзыв
          </button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => {}}>
            Повторить
          </button>
        </div>
      )}
    </div>
  );
}
