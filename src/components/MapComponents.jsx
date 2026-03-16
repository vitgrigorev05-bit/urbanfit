import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPin, Star, Users, TrendingUp } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix для иконок Leaflet в React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Кастомные иконки
const createCustomIcon = (color = '#4CAF50') => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        border: 3px solid white;
      ">
        <div style="
          width: 12px;
          height: 12px;
          background-color: white;
          border-radius: 50%;
        "></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

function MapController({ center, zoom }) {
  const map = useMap();
  useState(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export function LocationsMap({ locations, selectedLocation, onLocationSelect }) {
  const defaultCenter = [55.7558, 37.6173]; // Москва
  const defaultZoom = 11;

  const crowdLevelColors = {
    'низкий': '#4CAF50',
    'средний': '#FF9800',
    'высокий': '#F44336'
  };

  return (
    <div className="map-container" style={{ margin: '0', borderRadius: '0', height: '100%' }}>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <MapController center={defaultCenter} zoom={defaultZoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {locations.map(location => (
          <Marker
            key={location.id}
            position={location.coordinates}
            icon={createCustomIcon(crowdLevelColors[location.crowdLevel])}
            eventHandlers={{
              click: () => onLocationSelect(location)
            }}
          >
            <Popup>
              <div style={{ minWidth: '200px' }}>
                <img 
                  src={location.photo} 
                  alt={location.name}
                  style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '8px' }}
                />
                <h3 style={{ margin: '0 0 8px 0', fontSize: '15px' }}>{location.name}</h3>
                <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#666' }}>
                  <MapPin size={12} style={{ display: 'inline', marginRight: '4px' }} />
                  {location.address}
                </p>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                    <Star size={12} color="#FFC107" fill="#FFC107" />
                    <span>{location.rating}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                    <Users size={12} color="#666" />
                    <span>{location.crowdLevel}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                    <TrendingUp size={12} color="#4CAF50" />
                    <span>Безопасность: {location.safetyRating}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {location.equipment.slice(0, 3).map((eq, i) => (
                    <span 
                      key={i}
                      style={{ 
                        backgroundColor: '#f0f0f0', 
                        padding: '2px 8px', 
                        borderRadius: '4px', 
                        fontSize: '11px' 
                      }}
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export function LocationCard({ location, onSelect }) {
  const crowdLevelColors = {
    'низкий': 'var(--success-color)',
    'средний': 'var(--warning-color)',
    'высокий': 'var(--error-color)'
  };

  return (
    <div className="location-card" onClick={() => onSelect(location)} style={{ cursor: 'pointer' }}>
      <img src={location.photo} alt={location.name} className="location-image" />
      <div className="location-info">
        <h3 className="location-name">{location.name}</h3>
        <p className="location-address">
          <MapPin size={14} style={{ display: 'inline', marginRight: '4px' }} />
          {location.address}
        </p>
        <div className="location-ratings">
          <div className="location-rating-item">
            <Star size={14} color="#FFC107" fill="#FFC107" />
            <span>{location.rating}</span>
          </div>
          <div className="location-rating-item">
            <Users size={14} />
            <span style={{ color: crowdLevelColors[location.crowdLevel] }}>
              {location.crowdLevel}
            </span>
          </div>
          <div className="location-rating-item">
            <TrendingUp size={14} color="var(--success-color)" />
            <span>{location.safetyRating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LocationFilters({ filters, onFilterChange }) {
  const crowdLevels = [
    { id: 'all', name: 'Любая загруженность' },
    { id: 'низкий', name: '🟢 Низкая' },
    { id: 'средний', name: '🟡 Средняя' },
    { id: 'высокий', name: '🔴 Высокая' }
  ];

  return (
    <div className="filters-container">
      <div className="filter-chips">
        {crowdLevels.map(level => (
          <button
            key={level.id}
            className={`filter-chip ${filters.crowdLevel === level.id ? 'active' : ''}`}
            onClick={() => onFilterChange('crowdLevel', level.id)}
          >
            {level.name}
          </button>
        ))}
      </div>
    </div>
  );
}
