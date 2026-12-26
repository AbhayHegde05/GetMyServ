import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search, LayoutGrid, ArrowDownWideNarrow, ChevronDown, ArrowRight, RotateCcw
} from 'lucide-react';
import neighbourhoodIllustration from './neighbourhood.svg';
import { filterProviders, sortProviders } from './filter.js';
import { readSavedIds, writeSavedIds, hasSeenSplash, markSplashSeen } from './storage.js';
import { SplashScreen } from './components/SplashScreen.jsx';
import { Header } from './components/Header.jsx';
import { ProviderCard } from './components/ProviderCard.jsx';
import { ProviderDialog } from './components/ProviderDialog.jsx';
import { ContactView } from './components/ContactView.jsx';

const ROUTES = new Set(['home', 'providers', 'saved', 'contact']);

function getRouteFromHash(hash = window.location.hash) {
  const cleaned = String(hash || '').replace(/^#/, '').toLowerCase();
  if (ROUTES.has(cleaned)) return cleaned;
  return 'home';
}

function shouldShowInitialSplash() {
  if (typeof window === 'undefined') return false;
  const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
  const isDirectSectionLink = rawHash === 'providers' || rawHash === 'saved' || rawHash === 'contact';
  if (isDirectSectionLink) return false;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  return !hasSeenSplash();
}

export function App() {
  const [route, setRoute] = useState(() => getRouteFromHash());
  const [showSplash, setShowSplash] = useState(() => shouldShowInitialSplash());
  const [providers, setProviders] = useState([]);
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('default');
  const [savedIds, setSavedIds] = useState(() => readSavedIds());
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [contactProviderId, setContactProviderId] = useState(null);
  const lastTriggerRef = useRef(null);

  const dismissSplash = useCallback(() => {
    setShowSplash(false);
    markSplashSeen();
  }, []);

  useEffect(() => {
    markSplashSeen();
  }, []);

  useEffect(() => {
    function handleHashChange() {
      setRoute(getRouteFromHash());
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const loadProviders = useCallback(async () => {
    setStatus('loading');
    try {
      const response = await fetch('/api/providers');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Expected an array response');
      setProviders(data);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadProviders();
  }, [loadProviders]);

  const categories = useMemo(
    () => [...new Set(providers.map((item) => item.category))].sort(),
    [providers]
  );

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const validSavedCount = useMemo(() => {
    if (status !== 'ready') return savedIds.length;
    return providers.filter((item) => savedSet.has(item.id)).length;
  }, [providers, savedIds.length, savedSet, status]);

  const savedProviders = useMemo(
    () => providers.filter((item) => savedSet.has(item.id)),
    [providers, savedSet]
  );

  const baseList = route === 'saved' ? savedProviders : providers;

  const visibleProviders = useMemo(() => {
    const filtered = filterProviders(baseList, query, category);
    return sortProviders(filtered, sort);
  }, [baseList, query, category, sort]);

  const hasActiveFilters = query.length > 0 || category.length > 0;

  function resetFilters() {
    setQuery('');
    setCategory('');
  }

  function toggleSaved(id) {
    setSavedIds((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      writeSavedIds(next);
      return next;
    });
  }

  function handleViewDetails(provider, triggerEl) {
    lastTriggerRef.current = triggerEl || null;
    setSelectedProvider(provider);
  }

  function handleDialogClose(reason) {
    setSelectedProvider(null);
    if (reason === 'dismiss') {
      const trigger = lastTriggerRef.current;
      if (trigger && trigger.isConnected) {
        trigger.focus();
      }
    }
  }

  function handleContactProvider(providerId) {
    setContactProviderId(providerId);
    window.location.hash = '#contact';
    setRoute('contact');
    window.requestAnimationFrame(() => {
      const heading = document.getElementById('contact-heading');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus();
      }
    });
  }

  const isSavedView = route === 'saved';
  const showDirectory = route === 'home' || route === 'providers' || route === 'saved';
  const resultLabel = `${visibleProviders.length} result${visibleProviders.length !== 1 ? 's' : ''}`;

  return (
    <div className="app-shell">
      {showSplash && <SplashScreen onDismiss={dismissSplash} />}

      <a className="skip-link" href="#main-content">Skip to main content</a>

      <Header route={route} savedCount={validSavedCount} />

      <main id="main-content" className="container main-content">
        {route === 'home' && (
          <section className="intro-band" aria-labelledby="intro-heading">
            <div className="intro-copy">
              <h1 id="intro-heading" className="intro-heading">Home services, close to you.</h1>
              <p className="intro-text">
                Find local home-service listings across Bengaluru, Mysuru, Hubballi and Mangaluru.
              </p>
              <a className="intro-cta" href="#providers">
                <span>Browse providers</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
            <div className="intro-visual" aria-hidden="true">
              <img
                src={neighbourhoodIllustration}
                alt=""
                className="intro-illustration"
              />
            </div>
          </section>
        )}

        {showDirectory && (
          <section className="directory-section" aria-labelledby="directory-heading">
            <div className="directory-head">
              {route === 'home' ? (
                <h2 id="directory-heading" className="directory-heading">
                  Service providers
                </h2>
              ) : (
                <h1 id="directory-heading" className="directory-heading page-heading">
                  {isSavedView ? 'Saved providers' : 'Service providers'}
                </h1>
              )}

              {status === 'ready' && (
                <p className="result-count" aria-live="polite" aria-atomic="true">
                  {resultLabel}
                </p>
              )}
            </div>

            {(!isSavedView || savedProviders.length > 0 || status !== 'ready') && (
              <div className="controls-bar" role="search" aria-label="Filter service providers">
                <label className="control-field search-field">
                  <Search size={17} strokeWidth={2} className="control-icon" aria-hidden="true" />
                  <span className="sr-only">Search by name, city or category</span>
                  <input
                    type="search"
                    value={query}
                    placeholder="Search by name, city or category"
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>

                <label className="control-field category-field">
                  <LayoutGrid size={16} strokeWidth={2} className="control-icon" aria-hidden="true" />
                  <span className="sr-only">Category</span>
                  <select
                    aria-label="Category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                  >
                    <option value="">All categories</option>
                    {categories.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  <ChevronDown size={15} strokeWidth={2} className="control-chevron" aria-hidden="true" />
                </label>

                <label className="control-field sort-field">
                  <ArrowDownWideNarrow size={16} strokeWidth={2} className="control-icon" aria-hidden="true" />
                  <span className="sr-only">Sort providers</span>
                  <select
                    aria-label="Sort providers"
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                  >
                    <option value="default">Default order</option>
                    <option value="rating">Highest rated</option>
                    <option value="price">Lowest price</option>
                  </select>
                  <ChevronDown size={15} strokeWidth={2} className="control-chevron" aria-hidden="true" />
                </label>

                {hasActiveFilters && (
                  <button type="button" className="reset-inline-btn" onClick={resetFilters}>
                    <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            )}

            {status === 'loading' && (
              <div className="state-card" role="status">
                <p>Loading service providers…</p>
              </div>
            )}

            {status === 'error' && (
              <div className="state-card" role="alert">
                <h2>Couldn’t load providers</h2>
                <p>The local API request did not complete. Please try again.</p>
                <button type="button" className="btn-secondary" onClick={loadProviders}>
                  Try again
                </button>
              </div>
            )}

            {status === 'ready' && visibleProviders.length > 0 && (
              <div className="providers-grid" aria-label="Provider results">
                {visibleProviders.map((provider) => (
                  <ProviderCard
                    key={provider.id}
                    provider={provider}
                    saved={savedSet.has(provider.id)}
                    onToggleSave={() => toggleSaved(provider.id)}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}

            {status === 'ready' && visibleProviders.length === 0 && (
              <div className="state-card empty-state">
                {isSavedView && savedProviders.length === 0 ? (
                  <>
                    <h2>No saved providers yet</h2>
                    <p>Select Save on any provider card to keep a shortlist in this browser.</p>
                    <a className="btn-primary" href="#providers">
                      <span>Browse providers</span>
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </>
                ) : (
                  <>
                    <h2>{isSavedView ? 'No matching saved providers' : 'No matching providers'}</h2>
                    <p>Try a different search term or reset your filters to view all listings.</p>
                    <div className="empty-actions">
                      {hasActiveFilters && (
                        <button type="button" className="btn-secondary" onClick={resetFilters}>
                          <RotateCcw size={15} strokeWidth={2} aria-hidden="true" />
                          <span>Reset filters</span>
                        </button>
                      )}
                      {isSavedView && (
                        <a className="text-link" href="#providers">Browse providers</a>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </section>
        )}

        {route === 'contact' && (
          <ContactView
            providers={providers}
            status={status}
            preselectedProviderId={contactProviderId}
            onRetry={loadProviders}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>GetMyServ · Fictional sample listings for demonstration only.</p>
          <p className="footer-note">No bookings, real reviews, or data transmission.</p>
        </div>
      </footer>

      {selectedProvider && (
        <ProviderDialog
          provider={selectedProvider}
          saved={savedSet.has(selectedProvider.id)}
          onToggleSave={() => toggleSaved(selectedProvider.id)}
          onClose={handleDialogClose}
          onContact={handleContactProvider}
        />
      )}
    </div>
  );
}
