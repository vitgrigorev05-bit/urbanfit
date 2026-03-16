import { useState, useMemo } from 'react';
import { MapPin, Filter, Star } from 'lucide-react';
import { locations } from '../data/mockData';
import { LocationsMap, LocationCard, LocationFilters } from '../components/MapComponents';
import { Header } from '../components/Navigation';
import { BookingModal } from '../components/BookingComponents';
import { trainers } from '../data/mockData';

export function LocationsPage() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'list'
  const [filters, setFilters] = useState({
    crowdLevel: 'all'
  });

  const filteredLocations = useMemo(() => {
    if (filters.crowdLevel === 'all') return locations;
    return locations.filter(l => l.crowdLevel === filters.crowdLevel);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };

  const handleBookAtLocation = () => {
    setShowBookingModal(true);
  };

  return (
    <div>
      <Header title="Площадки" />

      {/* View Toggle */}
      <div style={{ padding: '12px 16px', display: 'flex', gap: '8px' }}>
        <button
          className={`filter-chip ${viewMode === 'map' ? 'active' : ''}`}
          onClick={() => setViewMode('map')}
          style={{ flex: 1 }}
        >
          Карта
        </button>
        <button
          className={`filter-chip ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => setViewMode('list')}
          style={{ flex: 1 }}
        >
          Список
        </button>
      </div>

      {/* Filters */}
      <LocationFilters filters={filters} onFilterChange={handleFilterChange} />

      {viewMode === 'map' ? (
        /* Map View */
        <div style={{ position: 'relative', height: 'calc(100vh - 280px)' }}>
          <LocationsMap 
            locations={filteredLocations}
            selectedLocation={selectedLocation}
            onLocationSelect={handleLocationSelect}
          />
          
          {/* Location Info Panel */}
          {selectedLocation && (
            <div style={{
              position: 'absolute',
              bottom: '16px',
              left: '16px',
              right: '16px',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '16px',
              padding: '16px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              zIndex: 1000
            }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <img 
                  src={selectedLocation.photo} 
                  alt={selectedLocation.name}
                  style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '15px' }}>{selectedLocation.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    <MapPin size={12} />
                    {selectedLocation.address}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ 
                      fontSize: '11px', 
                      padding: '2px 8px', 
                      borderRadius: '4px',
                      backgroundColor: 'rgba(255, 193, 7, 0.2)',
                      color: '#FFC107'
                    }}>
                      <Star size={10} style={{ display: 'inline', marginRight: '2px' }} fill="#FFC107" />
                      {selectedLocation.rating}
                    </span>
                    <span style={{ 
                      fontSize: '11px', 
                      padding: '2px 8px', 
                      borderRadius: '4px',
                      backgroundColor: selectedLocation.crowdLevel === 'низкий' 
                        ? 'rgba(76, 175, 80, 0.2)' 
                        : selectedLocation.crowdLevel === 'средний'
                        ? 'rgba(255, 152, 0, 0.2)'
                        : 'rgba(244, 67, 54, 0.2)',
                      color: selectedLocation.crowdLevel === 'низкий'
                        ? 'var(--success-color)'
                        : selectedLocation.crowdLevel === 'средний'
                        ? 'var(--warning-color)'
                        : 'var(--error-color)'
                    }}>
                      {selectedLocation.crowdLevel}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                className="btn btn-primary btn-block"
                style={{ marginTop: '12px' }}
                onClick={() => setShowBookingModal(true)}
              >
                <MapPin size={18} />
                Забронировать тренировку
              </button>
              <button 
                className="btn btn-secondary btn-block"
                style={{ marginTop: '8px' }}
                onClick={() => setSelectedLocation(null)}
              >
                Закрыть
              </button>
            </div>
          )}
        </div>
      ) : (
        /* List View */
        <div style={{ padding: '0 16px 100px' }}>
          {filteredLocations.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🗺️</div>
              <div className="empty-state-title">Площадки не найдены</div>
              <div className="empty-state-text">
                Попробуйте изменить фильтры
              </div>
            </div>
          ) : (
            filteredLocations.map(location => (
              <LocationCard 
                key={location.id}
                location={location}
                onSelect={handleLocationSelect}
              />
            ))
          )}
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          trainer={trainers[0]}
          location={selectedLocation || locations[0]}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedLocation(null);
          }}
        />
      )}
    </div>
  );
}
