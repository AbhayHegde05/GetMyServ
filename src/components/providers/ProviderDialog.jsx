import React, { useEffect, useRef } from 'react';
import { X, Heart, Mail, MapPin, Star } from 'lucide-react';
import { SERVICE_BY_CATEGORY } from '../../data/services.js';
import { ServiceIllustration } from '../illustrations/ServiceIllustration.jsx';

export function ProviderDialog({ provider, saved, onToggleSave, onClose, onContact }) {
  const dialogRef = useRef(null);
  const closeReasonRef = useRef('dismiss');
  const service = SERVICE_BY_CATEGORY[provider.category] || { bg: '#E8EEE6' };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    closeReasonRef.current = 'dismiss';
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [provider.id]);

  function handleDialogClose() {
    onClose(closeReasonRef.current);
  }

  function handleCloseClick() {
    closeReasonRef.current = 'dismiss';
    dialogRef.current?.close();
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      closeReasonRef.current = 'dismiss';
      dialogRef.current.close();
    }
  }

  function handleContactClick() {
    closeReasonRef.current = 'contact';
    dialogRef.current?.close();
    onContact(provider.id);
  }

  return (
    <dialog
      ref={dialogRef}
      className="provider-dialog"
      aria-labelledby="dialog-provider-name"
      onClose={handleDialogClose}
      onClick={handleBackdropClick}
    >
      <div className="dialog-grid">
        <button
          type="button"
          className="dialog-close"
          aria-label="Close details"
          onClick={handleCloseClick}
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="dialog-visual" style={{ backgroundColor: service.bg }}>
          <ServiceIllustration category={provider.category} variant={provider.id % 2} />
        </div>

        <div className="dialog-body">
          <span className="dialog-eyebrow">{provider.category}</span>
          <h2 id="dialog-provider-name">{provider.name}</h2>

          <div className="dialog-meta-row">
            <span className="dialog-meta-item">
              <MapPin size={14} strokeWidth={2} aria-hidden="true" />
              <span>{provider.city}</span>
            </span>
            <span
              className="dialog-meta-item"
              aria-label={`Rated ${provider.rating} out of 5 from ${provider.reviews} reviews`}
            >
              <Star size={14} strokeWidth={1.8} fill="#D89B38" color="#D89B38" aria-hidden="true" />
              <strong>{provider.rating}</strong>
              <span className="card-reviews">({provider.reviews} reviews)</span>
            </span>
          </div>

          <p className="dialog-description">{provider.description}</p>

          <div className="dialog-price-row">
            <span className="price-label">Starting price</span>
            <strong className="price-value">₹{provider.price}</strong>
          </div>

          <p className="dialog-note">
            Sample fictional listing for demonstration. Availability, bookings and verified reviews are not offered here.
          </p>

          <div className="dialog-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={handleContactClick}
            >
              <Mail size={16} strokeWidth={2} aria-hidden="true" />
              <span>Contact {provider.name}</span>
            </button>
            <button
              type="button"
              className={saved ? 'btn-secondary is-saved' : 'btn-secondary'}
              aria-pressed={saved}
              onClick={onToggleSave}
            >
              <Heart
                size={16}
                strokeWidth={2}
                fill={saved ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
