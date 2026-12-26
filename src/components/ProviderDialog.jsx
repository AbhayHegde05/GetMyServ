import React, { useEffect, useRef } from 'react';
import { X, Heart, Mail } from 'lucide-react';
import { ProviderMeta } from './ProviderCard.jsx';

export function ProviderDialog({ provider, saved, onToggleSave, onClose, onContact }) {
  const dialogRef = useRef(null);
  const closeReasonRef = useRef('dismiss');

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
      <div className="dialog-body">
        <button
          type="button"
          className="dialog-close"
          aria-label="Close details"
          onClick={handleCloseClick}
        >
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>

        <div id="dialog-provider-name">
          <ProviderMeta provider={provider} />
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
            <Heart size={16} strokeWidth={2} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
            <span>{saved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
