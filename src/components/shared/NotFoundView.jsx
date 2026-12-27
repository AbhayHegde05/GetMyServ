import React from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { NotFoundIllustration } from '../illustrations/EditorialIllustrations.jsx';

/**
 * Custom editorial 404 / "Page not available" view rendered for both
 * unavailable server paths (e.g. /random-page) and unknown hash routes (#missing).
 */
export function NotFoundView({ requestedPath, onGoHome, onExploreProviders }) {
  const displayPath = requestedPath && requestedPath.length > 64
    ? `${requestedPath.slice(0, 61)}…`
    : requestedPath;

  return (
    <section className="notfound-page route-view" aria-labelledby="notfound-heading">
      <div className="container">
        <div className="notfound-card">
          <NotFoundIllustration />
          <span className="eyebrow">404 · Page not available</span>
          <h1 id="notfound-heading" className="notfound-heading">
            This page isn’t <span className="editorial-accent">available.</span>
          </h1>
          <p className="notfound-text">
            {displayPath ? (
              <>
                We couldn’t find <code className="notfound-path">{displayPath}</code> in this neighbourhood.
                It may have moved or never existed.
              </>
            ) : (
              'The address you opened doesn’t match a page in this neighbourhood.'
            )}
          </p>

          <div className="notfound-actions">
            <a
              href="#home"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
            >
              <span>Back to home</span>
              <ArrowUpRight size={16} strokeWidth={2} className="btn-arrow" aria-hidden="true" />
            </a>
            <a
              href="#providers"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                onExploreProviders();
              }}
            >
              <Compass size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Explore providers</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
