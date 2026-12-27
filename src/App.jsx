import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  Search, LayoutGrid, ArrowDownWideNarrow, ChevronDown, ArrowUpRight, RotateCcw
} from 'lucide-react';
import { filterProviders, sortProviders } from './filter.js';
import { readSavedIds, writeSavedIds, hasSeenSplash, markSplashSeen } from './storage.js';
import { SplashScreen } from './components/layout/SplashScreen.jsx';
import { Header } from './components/layout/Header.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { HomeView } from './components/home/HomeView.jsx';
import { ProviderCard } from './components/providers/ProviderCard.jsx';
import { ProviderDialog } from './components/providers/ProviderDialog.jsx';
import { ContactView } from './components/contact/ContactView.jsx';
import { TopProgressBar, LoadingTransition } from './components/shared/LoadingTransition.jsx';
import { NotFoundView } from './components/shared/NotFoundView.jsx';
import {
  EmptySavedIllustration,
  EmptySearchIllustration,
  ErrorIllustration
} from './components/illustrations/EditorialIllustrations.jsx';

const ROUTES = new Set(['home', 'providers', 'saved', 'contact']);

function isKnownPathname(pathname = window.location.pathname) {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

function getRouteFromLocation(pathname = window.location.pathname, hash = window.location.hash) {
  if (!isKnownPathname(pathname)) return 'notfound';
  const cleaned = String(hash || '').replace(/^#/, '').toLowerCase();
  if (!cleaned) return 'home';
  if (ROUTES.has(cleaned)) return cleaned;
  return 'notfound';
}

function getRequestedPath(pathname = window.location.pathname, hash = window.location.hash) {
  if (!isKnownPathname(pathname)) return pathname;
  const cleaned = String(hash || '').replace(/^#/, '');
  return cleaned ? `#${cleaned}` : pathname;
}

function shouldShowInitialSplash() {
  if (typeof window === 'undefined') return false;
  if (getRouteFromLocation() !== 'home') return false;
  const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (rawHash === 'providers' || rawHash === 'saved' || rawHash === 'contact') return false;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  return !hasSeenSplash();
}

function runViewTransition(update) {
  if (
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    document.startViewTransition(() => {
      flushSync(update);
    });
  } else {
    update();
  }
}

export function App() {
  const [route, setRoute] = useState(() => getRouteFromLocation());
  const [requestedPath, setRequestedPath] = useState(() => getRequestedPath());
  const [showSplash, setShowSplash] = useState(() => shouldShowInitialSplash());
  const [providers, setProviders] = useState([]);
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('default');
  const [savedIds, setSavedIds] = useState(() => readSavedIds());
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [contactProviderId, setContactProviderId] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const lastTriggerRef = useRef(null);
  const transitionTimerRef = useRef(null);

  const pulseProgress = useCallback(() => {
    setIsTransitioning(true);
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 320);
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const dismissSplash = useCallback(() => {
    setShowSplash(false);
    markSplashSeen();
  }, []);

  useEffect(() => {
    markSplashSeen();
  }, []);

  useEffect(() => {
    function syncLocation() {
      const next = getRouteFromLocation();
      setRequestedPath(getRequestedPath());
      pulseProgress();
      runViewTransition(() => {
        setRoute(next);
      });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
    };
  }, [pulseProgress]);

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

  // Give providers in the same category subtle visual variation
  const categoryVariantMap = useMemo(() => {
    const seen = new Map();
    const map = new Map();
    providers.forEach((p) => {
      const count = seen.get(p.category) || 0;
      map.set(p.id, count % 2);
      seen.set(p.category, count + 1);
    });
    return map;
  }, [providers]);

  const hasActiveFilters = query.length > 0 || category.length > 0;

  function resetFilters() {
    setQuery('');
    setCategory('');
  }

  function navigateToRoute(targetRoute, options = {}) {
    const hash = `#${targetRoute}`;
    if (!isKnownPathname()) {
      window.history.pushState(null, '', `/${hash}`);
    } else if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    pulseProgress();
    runViewTransition(() => {
      if (options.resetFilters) {
        setQuery('');
        setCategory(options.category ?? '');
        setSort('default');
      }
      setRoute(targetRoute);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function navigateToProviders(selectedCategory = '') {
    navigateToRoute('providers', { resetFilters: true, category: selectedCategory });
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
    runViewTransition(() => {
      setRoute('contact');
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.requestAnimationFrame(() => {
      const heading = document.getElementById('contact-heading');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus();
      }
    });
  }

  const isSavedView = route === 'saved';
  const showDirectory = route === 'providers' || route === 'saved';
  const resultLabel = `${visibleProviders.length} result${visibleProviders.length !== 1 ? 's' : ''}`;

  return (
    <div className="app-shell">
      <TopProgressBar active={status === 'loading' || isTransitioning} />
      {showSplash && <SplashScreen onDismiss={dismissSplash} />}

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header
        route={route}
        savedCount={validSavedCount}
        onNavigate={(target) => navigateToRoute(target)}
      />

      <main id="main-content" className="main-content">
        {route === 'home' && (
          <HomeView
            onExploreAll={() => navigateToProviders('')}
            onSelectCategory={(cat) => navigateToProviders(cat)}
          />
        )}

        {showDirectory && (
          <section className="directory-page route-view" aria-labelledby="directory-heading">
            <div className="container">
              <div className="page-header-row">
                <div>
                  <span className="eyebrow">{isSavedView ? 'Shortlist' : 'Directory'}</span>
                  <h1 id="directory-heading" className="page-heading">
                    {isSavedView ? (
                      <>
                        Your saved <span className="editorial-accent">professionals.</span>
                      </>
                    ) : (
                      <>
                        Find your <span className="editorial-accent">professional.</span>
                      </>
                    )}
                  </h1>
                </div>

                {status === 'ready' && (
                  <p className="result-count" aria-live="polite" aria-atomic="true">
                    {resultLabel}
                  </p>
                )}
              </div>

              {(!isSavedView || savedProviders.length > 0 || status !== 'ready') && (
                <div className="controls-bar" role="search" aria-label="Filter service providers">
                  <label className="control-field search-field">
                    <Search size={17} strokeWidth={1.9} className="control-icon" aria-hidden="true" />
                    <span className="sr-only">Search by name, city or category</span>
                    <input
                      type="search"
                      value={query}
                      placeholder="Search by name, city or category"
                      onChange={(event) => setQuery(event.target.value)}
                    />
                  </label>

                  <label className="control-field category-field">
                    <LayoutGrid size={16} strokeWidth={1.9} className="control-icon" aria-hidden="true" />
                    <span className="sr-only">Category</span>
                    <select
                      aria-label="Category"
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                    >
                      <option value="">All categories</option>
                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={15} strokeWidth={1.9} className="control-chevron" aria-hidden="true" />
                  </label>

                  <label className="control-field sort-field">
                    <ArrowDownWideNarrow size={16} strokeWidth={1.9} className="control-icon" aria-hidden="true" />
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
                    <ChevronDown size={15} strokeWidth={1.9} className="control-chevron" aria-hidden="true" />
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
                <>
                  <LoadingTransition label="Preparing local listings…" />
                  <div className="providers-grid" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="skeleton-card">
                        <div className="skeleton-visual skeleton-shimmer" />
                        <div className="skeleton-lines">
                          <div className="skeleton-line w-40 skeleton-shimmer" />
                          <div className="skeleton-line w-70 skeleton-shimmer" />
                          <div className="skeleton-line w-90 skeleton-shimmer" />
                          <div className="skeleton-line w-50 skeleton-shimmer" />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {status === 'error' && (
                <div className="state-card" role="alert">
                  <ErrorIllustration />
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
                      variant={categoryVariantMap.get(provider.id) || 0}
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
                      <EmptySavedIllustration />
                      <h2>No saved providers yet</h2>
                      <p>Keep your favourite services close by tapping the heart icon on any listing.</p>
                      <a
                        className="btn-primary"
                        href="#providers"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToProviders('');
                        }}
                      >
                        <span>Explore providers</span>
                        <ArrowUpRight size={16} strokeWidth={2} className="btn-arrow" aria-hidden="true" />
                      </a>
                    </>
                  ) : (
                    <>
                      <EmptySearchIllustration />
                      <h2>{isSavedView ? 'No matching saved providers' : 'No providers found.'}</h2>
                      <p>Try a different search term or reset your filters to view all listings.</p>
                      <div className="empty-actions">
                        {hasActiveFilters && (
                          <button type="button" className="btn-secondary" onClick={resetFilters}>
                            <RotateCcw size={15} strokeWidth={2} aria-hidden="true" />
                            <span>Reset filters</span>
                          </button>
                        )}
                        {isSavedView && (
                          <a className="text-link text-link-underline" href="#providers">
                            Explore providers
                          </a>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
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

        {route === 'notfound' && (
          <NotFoundView
            requestedPath={requestedPath}
            onGoHome={() => navigateToRoute('home')}
            onExploreProviders={() => navigateToProviders('')}
          />
        )}
      </main>

      <Footer onNavigate={(target) => navigateToRoute(target)} />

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
