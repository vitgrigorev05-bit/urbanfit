import { useState, useMemo } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { bookings, locations } from '../data/mockData';
import { BookingCard } from '../components/BookingComponents';
import { Header } from '../components/Navigation';
import { BookingModal } from '../components/BookingComponents';
import { trainers } from '../data/mockData';
import { format, startOfWeek, addWeeks, isSameDay, eachDayOfInterval } from 'date-fns';
import { ru } from 'date-fns/locale';

export function SchedulePage() {
  const { bookings: userBookings, cancelBooking, setCurrentView } = useApp();
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date()));
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedView, setSelectedView] = useState('list'); // 'list' or 'calendar'

  const weekDays = useMemo(() => {
    return eachDayOfInterval({
      start: currentWeekStart,
      end: addWeeks(currentWeekStart, 1)
    });
  }, [currentWeekStart]);

  const upcomingBookings = useMemo(() => {
    return [...userBookings, ...bookings]
      .filter(b => new Date(b.date) >= new Date() && b.status !== 'cancelled')
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [userBookings]);

  const pastBookings = useMemo(() => {
    return [...userBookings, ...bookings]
      .filter(b => new Date(b.date) < new Date())
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [userBookings]);

  const nextWeek = () => {
    setCurrentWeekStart(prev => addWeeks(prev, 1));
  };

  const prevWeek = () => {
    setCurrentWeekStart(prev => addWeeks(prev, -1));
  };

  const getBookingsForDay = (date) => {
    return [...userBookings, ...bookings].filter(b => isSameDay(new Date(b.date), date));
  };

  const handleBookNew = () => {
    setCurrentView('trainers');
  };

  return (
    <div>
      <Header title="Расписание" />

      {/* View Toggle */}
      <div style={{ padding: '16px', display: 'flex', gap: '8px' }}>
        <button
          className={`filter-chip ${selectedView === 'list' ? 'active' : ''}`}
          onClick={() => setSelectedView('list')}
          style={{ flex: 1 }}
        >
          Список
        </button>
        <button
          className={`filter-chip ${selectedView === 'calendar' ? 'active' : ''}`}
          onClick={() => setSelectedView('calendar')}
          style={{ flex: 1 }}
        >
          Календарь
        </button>
      </div>

      {selectedView === 'calendar' ? (
        /* Calendar View */
        <div style={{ padding: '0 16px 100px' }}>
          {/* Week Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <button className="icon-btn" onClick={prevWeek}>
              <ChevronLeft size={20} />
            </button>
            <span style={{ fontWeight: '600' }}>
              {format(currentWeekStart, 'd MMM', { locale: ru })} - {format(addWeeks(currentWeekStart, 1), 'd MMM', { locale: ru })}
            </span>
            <button className="icon-btn" onClick={nextWeek}>
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Week Days Header */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
            {weekDays.slice(0, 7).map((day, index) => (
              <div 
                key={index}
                style={{ 
                  textAlign: 'center',
                  padding: '8px 4px',
                  borderRadius: '8px',
                  backgroundColor: isSameDay(day, new Date()) ? 'var(--primary-color)' : 'var(--bg-secondary)',
                  color: isSameDay(day, new Date()) ? 'white' : 'var(--text-primary)'
                }}
              >
                <div style={{ fontSize: '11px', marginBottom: '4px' }}>
                  {format(day, 'EEE', { locale: ru })}
                </div>
                <div style={{ fontSize: '16px', fontWeight: '700' }}>
                  {format(day, 'd')}
                </div>
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {weekDays.slice(0, 7).map((day, index) => {
              const dayBookings = getBookingsForDay(day);
              return (
                <div
                  key={index}
                  style={{
                    minHeight: '80px',
                    padding: '8px 4px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-card)',
                    border: isSameDay(day, new Date()) ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                    position: 'relative'
                  }}
                >
                  {dayBookings.length > 0 && (
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary-color)',
                      position: 'absolute',
                      top: '4px',
                      right: '4px'
                    }} />
                  )}
                  {dayBookings.slice(0, 2).map((booking, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: '9px',
                        padding: '2px',
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        borderRadius: '4px',
                        marginBottom: '2px',
                        textAlign: 'center',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {format(new Date(booking.date), 'HH:mm')}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Upcoming Section */}
          <div style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={20} color="var(--primary-color)" />
              Ближайшие тренировки
            </h3>
            
            {upcomingBookings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📅</div>
                <div className="empty-state-title">Нет предстоящих тренировок</div>
                <div className="empty-state-text">
                  Забронируйте тренировку с тренером
                </div>
                <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={handleBookNew}>
                  <Plus size={18} />
                  Найти тренера
                </button>
              </div>
            ) : (
              upcomingBookings.map((booking, index) => (
                <div key={booking.id || index}>
                  {index === 0 && (
                    <div style={{ 
                      backgroundColor: 'rgba(76, 175, 80, 0.1)',
                      borderLeft: '3px solid var(--success-color)',
                      padding: '12px',
                      borderRadius: '8px',
                      marginBottom: '12px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success-color)', fontWeight: '600' }}>
                        <Clock size={16} />
                        Ближайшая тренировка
                      </div>
                    </div>
                  )}
                  <BookingCard booking={booking} onCancel={cancelBooking} />
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        /* List View */
        <div style={{ padding: '0 16px 100px' }}>
          {/* Today's Schedule */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CalendarIcon size={20} color="var(--primary-color)" />
              Сегодня
            </h3>
            
            {upcomingBookings.filter(b => isSameDay(new Date(b.date), new Date())).length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '32px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
                <div style={{ color: 'var(--text-secondary)' }}>На сегодня тренировок нет</div>
              </div>
            ) : (
              upcomingBookings
                .filter(b => isSameDay(new Date(b.date), new Date()))
                .map(booking => (
                  <BookingCard key={booking.id} booking={booking} onCancel={cancelBooking} />
                ))
            )}
          </div>

          {/* This Week */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={20} color="var(--primary-color)" />
              На этой неделе
            </h3>
            
            {upcomingBookings
              .filter(b => !isSameDay(new Date(b.date), new Date()))
              .map(booking => (
                <BookingCard key={booking.id} booking={booking} onCancel={cancelBooking} />
              ))}
          </div>

          {/* Past Workouts */}
          {pastBookings.length > 0 && (
            <div>
              <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CalendarIcon size={20} color="var(--text-muted)" />
                Прошедшие
              </h3>
              
              {pastBookings.slice(0, 5).map(booking => (
                <BookingCard key={booking.id} booking={{ ...booking, status: 'completed' }} onCancel={() => {}} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* FAB for new booking */}
      <button
        className="btn btn-primary"
        onClick={handleBookNew}
        style={{
          position: 'fixed',
          bottom: 'calc(var(--bottom-nav-height) + 16px)',
          right: '16px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          padding: 0,
          boxShadow: '0 4px 12px rgba(76, 175, 80, 0.4)',
          zIndex: 999
        }}
      >
        <Plus size={24} />
      </button>
    </div>
  );
}
