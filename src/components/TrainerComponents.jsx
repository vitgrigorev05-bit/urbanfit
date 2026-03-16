import { Star, MapPin, Clock } from 'lucide-react';

export function TrainerCard({ trainer, onClick, showDetails = false }) {
  const specializationIcons = {
    'воркаут': '🤸',
    'йога': '🧘',
    'бег': '🏃',
    'калистеника': '💪'
  };

  return (
    <div className="trainer-card trainer-card-content" onClick={() => onClick(trainer)}>
      <img src={trainer.photo} alt={trainer.name} className="trainer-photo" />
      <div
        className={`trainer-status ${trainer.status}`}
        title={trainer.status === 'online' ? 'Онлайн' : 'Оффлайн'}
      />
      <div className="trainer-info">
        <div className="trainer-name">{trainer.name}</div>
        <div className="trainer-specialty">
          {specializationIcons[trainer.specialization]} {trainer.specialization}
        </div>
        <div className="trainer-rating">
          <Star className="star" size={14} fill="#FFC107" />
          <span>{trainer.rating}</span>
          <span>• {trainer.reviews} отзывов</span>
        </div>
        <div className="trainer-rating">
          <MapPin size={14} />
          <span>{trainer.district}</span>
        </div>
        {showDetails && (
          <>
            <div className="trainer-rating">
              <Clock size={14} />
              <span>{trainer.experience} лет опыта</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
              {trainer.description}
            </p>
          </>
        )}
      </div>
      <div className="trainer-price">{trainer.price} ₽</div>
    </div>
  );
}

export function TrainerFilters({ filters, onFilterChange }) {
  const specializations = [
    { id: 'all', name: 'Все', icon: '📋' },
    { id: 'воркаут', name: 'Воркаут', icon: '🤸' },
    { id: 'йога', name: 'Йога', icon: '🧘' },
    { id: 'бег', name: 'Бег', icon: '🏃' },
    { id: 'калистеника', name: 'Калистеника', icon: '💪' }
  ];

  const priceRanges = [
    { id: 'all', name: 'Любая цена' },
    { id: 'budget', name: 'до 2000₽' },
    { id: 'medium', name: '2000-2500₽' },
    { id: 'premium', name: '2500₽+' }
  ];

  const ratingFilters = [
    { id: 'all', name: 'Любой рейтинг' },
    { id: '4.5', name: '4.5+ ⭐' },
    { id: '4.0', name: '4.0+ ⭐' }
  ];

  return (
    <div className="filters-container">
      <div className="filter-chips" style={{ marginBottom: '12px' }}>
        {specializations.map(spec => (
          <button
            key={spec.id}
            className={`filter-chip ${filters.specialization === spec.id ? 'active' : ''}`}
            onClick={() => onFilterChange('specialization', spec.id)}
          >
            {spec.icon} {spec.name}
          </button>
        ))}
      </div>
      <div className="filter-chips" style={{ marginBottom: '12px' }}>
        {priceRanges.map(price => (
          <button
            key={price.id}
            className={`filter-chip ${filters.price === price.id ? 'active' : ''}`}
            onClick={() => onFilterChange('price', price.id)}
          >
            {price.name}
          </button>
        ))}
      </div>
      <div className="filter-chips">
        {ratingFilters.map(rating => (
          <button
            key={rating.id}
            className={`filter-chip ${filters.rating === rating.id ? 'active' : ''}`}
            onClick={() => onFilterChange('rating', rating.id)}
          >
            {rating.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TrainerListItem({ trainer, onClick }) {
  return (
    <div className="card" onClick={() => onClick(trainer)} style={{ cursor: 'pointer' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <img 
          src={trainer.photo} 
          alt={trainer.name} 
          style={{ width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover' }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: '600', marginBottom: '4px' }}>{trainer.name}</div>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {trainer.specialization} • {trainer.district}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <span style={{ color: '#FFC107' }}>⭐ {trainer.rating}</span>
            <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{trainer.price} ₽</span>
          </div>
        </div>
        <div className={`trainer-status ${trainer.status}`} style={{ position: 'static', marginLeft: '8px' }} />
      </div>
    </div>
  );
}
