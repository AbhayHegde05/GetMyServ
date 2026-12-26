import React from 'react';
import {
  Sparkles, Zap, Droplets, Hammer, Snowflake, PaintRoller, House,
  MapPin, Star, Heart, ArrowRight
} from 'lucide-react';

export const CATEGORY_ICONS = {
  Cleaning: Sparkles,
  Electrical: Zap,
  Plumbing: Droplets,
  Carpentry: Hammer,
  'AC Repair': Snowflake,
  Painting: PaintRoller
};

export function ProviderMeta({ provider }) {
  const Icon = CATEGORY_ICONS[provider.category] || House;
  return (
    <>
      <div className="card-identity">
        <div className="icon-tile" data-category={provider.category} aria-hidden="true">
          <Icon size={21} strokeWidth={1.9} />
        </div>
        <div className="card-title-group">
          <h3 className="card-title">{provider.name}</h3>
          <p className="card-category">{provider.category}</p>
        </div>
      </div>
      <div className="card-facts">
        <span className="fact">
          <MapPin size={14} strokeWidth={2} aria-hidden="true" />
          <span>{provider.city}</span>
        </span>
        <span className="fact-dot" aria-hidden="true" />
        <span className="fact" aria-label={`Rated ${provider.rating} out of 5 from ${provider.reviews} reviews`}>
          <Star size={14} strokeWidth={2} fill="#C98A1A" color="#C98A1A" aria-hidden="true" />
          <strong>{provider.rating}</strong>
          <span className="fact-muted">/ 5 ({provider.reviews} reviews)</span>
        </span>
      </div>
    </>
  );
}

export function ProviderCard({ provider, saved, onToggleSave, onViewDetails }) {
  return (
    <article className="provider-card">
      <div className="card-top">
        <div className="card-identity">
          <div className="icon-tile" data-category={provider.category} aria-hidden="true">
            {React.createElement(CATEGORY_ICONS[provider.category] || House, {
              size: 21,
              strokeWidth: 1.9
            })}
          </div>
          <div className="card-title-group">
            <h3 className="card-title">{provider.name}</h3>
            <p className="card-category">{provider.category}</p>
          </div>
        </div>
        <button
          type="button"
          className={saved ? 'save-btn is-saved' : 'save-btn'}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${provider.name} from saved` : `Save ${provider.name}`}
          onClick={onToggleSave}
        >
          <Heart size={15} strokeWidth={2} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
          <span className="save-label">{saved ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      <div className="card-facts">
        <span className="fact">
          <MapPin size={14} strokeWidth={2} aria-hidden="true" />
          <span>{provider.city}</span>
        </span>
        <span className="fact-dot" aria-hidden="true" />
        <span className="fact" aria-label={`Rated ${provider.rating} out of 5 from ${provider.reviews} reviews`}>
          <Star size={14} strokeWidth={2} fill="#C98A1A" color="#C98A1A" aria-hidden="true" />
          <strong>{provider.rating}</strong>
          <span className="fact-muted">/ 5 ({provider.reviews} reviews)</span>
        </span>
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
    </article>
  );
}
