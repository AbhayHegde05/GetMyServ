import React from 'react';
import { MapPin, Star, Heart, ArrowRight } from 'lucide-react';
import { SERVICE_BY_CATEGORY } from '../../data/services.js';
import { ServiceIllustration } from '../illustrations/ServiceIllustration.jsx';

export function ProviderCard({ provider, variant = 0, saved, onToggleSave, onViewDetails }) {
  const service = SERVICE_BY_CATEGORY[provider.category] || { bg: '#E8EEE6' };

  return (
    <article className="provider-card">
      <div className="card-visual" style={{ backgroundColor: service.bg }}>
        <ServiceIllustration category={provider.category} variant={variant} />
        <button
          type="button"
          className={saved ? 'save-btn is-saved' : 'save-btn'}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${provider.name} from saved` : `Save ${provider.name}`}
          onClick={onToggleSave}
        >
          <Heart
            size={17}
            strokeWidth={1.9}
            fill={saved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="card-body">
        <div className="card-meta-top">
          <span className="card-category">{provider.category}</span>
          <span className="card-city">
            <MapPin size={13} strokeWidth={2} aria-hidden="true" />
            <span>{provider.city}</span>
          </span>
        </div>

        <h3 className="card-title">{provider.name}</h3>
        <p className="card-desc">{provider.description}</p>

        <div
          className="card-rating-row"
          aria-label={`Rated ${provider.rating} out of 5 from ${provider.reviews} reviews`}
        >
          <Star size={14} strokeWidth={1.8} fill="#D89B38" color="#D89B38" aria-hidden="true" />
          <strong>{provider.rating}</strong>
          <span className="card-reviews">({provider.reviews} reviews)</span>
        </div>

        <div className="card-footer">
          <div className="price-block">
            <span className="price-label">From</span>
            <strong className="price-value">₹{provider.price}</strong>
          </div>
          <button
            type="button"
            className="details-btn"
            aria-label={`View details for ${provider.name}`}
            onClick={(event) => onViewDetails(provider, event.currentTarget)}
          >
            <span>View details</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
