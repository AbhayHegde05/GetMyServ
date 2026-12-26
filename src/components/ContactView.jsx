import React, { useEffect, useState } from 'react';
import { Eye, CheckCircle2, ArrowLeft } from 'lucide-react';

const MAX_NAME = 80;
const MAX_EMAIL = 120;
const MAX_MESSAGE = 500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values, providers) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();
  const providerMatch = providers.find((item) => String(item.id) === values.providerId);

  if (!providerMatch) {
    errors.providerId = 'Please select a provider from the list.';
  }
  if (!trimmedName) {
    errors.name = 'Enter your name (cannot be blank or spaces only).';
  } else if (trimmedName.length > MAX_NAME) {
    errors.name = `Name must be ${MAX_NAME} characters or fewer.`;
  }
  if (!trimmedEmail) {
    errors.email = 'Enter an email address (cannot be blank or spaces only).';
  } else if (trimmedEmail.length > MAX_EMAIL) {
    errors.email = `Email must be ${MAX_EMAIL} characters or fewer.`;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address such as name@example.com.';
  }
  if (!trimmedMessage) {
    errors.message = 'Enter a short message (cannot be blank or spaces only).';
  } else if (trimmedMessage.length > MAX_MESSAGE) {
    errors.message = `Message must be ${MAX_MESSAGE} characters or fewer.`;
  }

  return { errors, providerMatch, trimmedName, trimmedEmail, trimmedMessage };
}

export function ContactView({ providers, status, preselectedProviderId, onRetry }) {
  const [values, setValues] = useState({
    providerId: preselectedProviderId ? String(preselectedProviderId) : '',
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (preselectedProviderId) {
      setValues((current) => ({ ...current, providerId: String(preselectedProviderId) }));
      setPreview(null);
      setErrors((current) => ({ ...current, providerId: undefined }));
    }
  }, [preselectedProviderId]);

  function updateField(field, nextValue) {
    setValues((current) => ({ ...current, [field]: nextValue }));
    setPreview(null);
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = validateForm(values, providers);
    setErrors(result.errors);
    if (Object.keys(result.errors).length > 0) {
      setPreview(null);
      return;
    }
    setPreview({
      provider: result.providerMatch,
      name: result.trimmedName,
      email: result.trimmedEmail,
      message: result.trimmedMessage
    });
  }

  return (
    <section className="contact-section" aria-labelledby="contact-heading">
      <div className="section-header">
        <div>
          <h1 id="contact-heading" className="page-heading">Contact a provider</h1>
          <p className="page-subtitle">
            Preview an enquiry using fictional details. Nothing is sent, logged, or saved.
          </p>
        </div>
        <a href="#providers" className="text-link back-link">
          <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          <span>Back to providers</span>
        </a>
      </div>

      {status === 'loading' && (
        <div className="state-card" role="status">
          <p>Loading provider list…</p>
        </div>
      )}

      {status === 'error' && (
        <div className="state-card" role="alert">
          <h2>Couldn’t load providers</h2>
          <p>Check that the local server is running and try again.</p>
          <button type="button" className="btn-secondary" onClick={onRetry}>Try again</button>
        </div>
      )}

      {status === 'ready' && (
        <div className="contact-layout">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="contact-provider" className="form-label">
                Provider <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <select
                id="contact-provider"
                name="providerId"
                className={errors.providerId ? 'form-control has-error' : 'form-control'}
                required
                value={values.providerId}
                aria-invalid={Boolean(errors.providerId)}
                aria-describedby={errors.providerId ? 'contact-provider-error' : undefined}
                onChange={(event) => updateField('providerId', event.target.value)}
              >
                <option value="">Select a provider</option>
                {providers.map((provider) => (
                  <option key={provider.id} value={String(provider.id)}>
                    {provider.name} — {provider.category}, {provider.city}
                  </option>
                ))}
              </select>
              {errors.providerId && (
                <p id="contact-provider-error" className="field-error" role="alert">
                  {errors.providerId}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Your name <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className={errors.name ? 'form-control has-error' : 'form-control'}
                required
                maxLength={MAX_NAME}
                placeholder="e.g. Ananya Rao"
                autoComplete="off"
                value={values.name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                onChange={(event) => updateField('name', event.target.value)}
              />
              {errors.name && (
                <p id="contact-name-error" className="field-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email address <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className={errors.email ? 'form-control has-error' : 'form-control'}
                required
                maxLength={MAX_EMAIL}
                placeholder="e.g. ananya.rao@example.com"
                autoComplete="off"
                value={values.email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                onChange={(event) => updateField('email', event.target.value)}
              />
              {errors.email && (
                <p id="contact-email-error" className="field-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="contact-message" className="form-label">
                  Message <span className="required-mark" aria-hidden="true">*</span>
                </label>
                <span className="char-count" aria-live="polite">
                  {values.message.length}/{MAX_MESSAGE}
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                className={errors.message ? 'form-control form-textarea has-error' : 'form-control form-textarea'}
                required
                maxLength={MAX_MESSAGE}
                placeholder="e.g. Looking for a kitchen deep clean this Saturday morning."
                value={values.message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                onChange={(event) => updateField('message', event.target.value)}
              />
              {errors.message && (
                <p id="contact-message-error" className="field-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                <Eye size={16} strokeWidth={2} aria-hidden="true" />
                <span>Preview enquiry</span>
              </button>
              <p className="form-hint">Use fictional example details only.</p>
            </div>
          </form>

          <aside className="preview-panel" aria-live="polite" aria-label="Enquiry preview">
            {preview ? (
              <div className="preview-card">
                <div className="preview-badge">
                  <CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" />
                  <span>Preview ready — nothing was sent</span>
                </div>
                <h2 className="preview-title">What would be sent</h2>
                <dl className="preview-list">
                  <div>
                    <dt>To</dt>
                    <dd>{preview.provider.name} ({preview.provider.category}, {preview.provider.city})</dd>
                  </div>
                  <div>
                    <dt>From</dt>
                    <dd>{preview.name}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{preview.email}</dd>
                  </div>
                  <div>
                    <dt>Message</dt>
                    <dd className="preview-message">{preview.message}</dd>
                  </div>
                </dl>
                <p className="preview-disclaimer">
                  Nothing was sent, logged, or persisted in this demonstration. Editing any field clears this preview.
                </p>
              </div>
            ) : (
              <div className="preview-placeholder">
                <h2>Enquiry preview</h2>
                <p>
                  Complete the form and select <strong>Preview enquiry</strong> to review exactly what would be sent. No email is dispatched and no contact details are stored.
                </p>
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
