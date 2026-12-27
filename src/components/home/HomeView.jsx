import React, { Suspense, lazy, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services.js';
import { MiniatureHouseFallback } from '../illustrations/MiniatureHouseFallback.jsx';
import { ClosingCtaIllustration } from '../illustrations/EditorialIllustrations.jsx';
import { ServiceCarousel } from './ServiceCarousel.jsx';
import { HowItWorks } from './HowItWorks.jsx';

const LazyMiniatureHouse = lazy(() => import('../three/MiniatureHouse.jsx'));

export function HomeView({ onExploreAll, onSelectCategory }) {
  const [activeCategory, setActiveCategory] = useState(null);

  function handleScrollToServices(event) {
    event.preventDefault();
    const target = document.getElementById('services-showcase');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="route-view">
      {/* 1. Asymmetric Editorial Hero with Interactive 3D Miniature House */}
      <section className="home-hero" aria-labelledby="intro-heading">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Home services, simplified</span>
              <h1 id="intro-heading" className="hero-heading">
                Everything your{' '}
                <span className="editorial-accent">home needs.</span>
              </h1>
              <p className="hero-description">
                Discover local professionals for everyday repairs, maintenance and home care.
              </p>
              <div className="hero-actions">
                <a
                  href="#providers"
                  className="btn-primary intro-cta"
                  onClick={(e) => {
                    e.preventDefault();
                    onExploreAll();
                  }}
                >
                  <span>Explore providers</span>
                  <ArrowUpRight size={17} strokeWidth={2} className="btn-arrow" aria-hidden="true" />
                </a>
                <a
                  href="#services-showcase"
                  className="hero-scroll-link"
                  onClick={handleScrollToServices}
                >
                  <span>Explore services</span>
                  <ArrowDown size={15} strokeWidth={1.9} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-stage-wrap">
              <Suspense
                fallback={
                  <div className="house-stage">
                    <MiniatureHouseFallback
                      activeCategory={activeCategory}
                      onHoverCategory={setActiveCategory}
                      onSelectCategory={onSelectCategory}
                    />
                  </div>
                }
              >
                <LazyMiniatureHouse
                  activeCategory={activeCategory}
                  onHoverCategory={setActiveCategory}
                  onSelectCategory={onSelectCategory}
                />
              </Suspense>

              <div className="hotspot-strip" role="group" aria-label="Explore rooms and services">
                {SERVICE_CATEGORIES.map((service) => {
                  const isActive = activeCategory === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      className={isActive ? 'hotspot-trigger is-active' : 'hotspot-trigger'}
                      onMouseEnter={() => setActiveCategory(service.id)}
                      onMouseLeave={() => setActiveCategory(null)}
                      onFocus={() => setActiveCategory(service.id)}
                      onBlur={() => setActiveCategory(null)}
                      onClick={() => onSelectCategory(service.id)}
                    >
                      <span className="hotspot-trigger-dot" aria-hidden="true" />
                      <span>{service.id}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Discovery Editorial Carousel */}
      <ServiceCarousel onSelectCategory={onSelectCategory} />

      {/* 3. Interactive How It Works Story */}
      <HowItWorks />

      {/* 4. Closing Call to Action */}
      <section className="closing-section" aria-labelledby="closing-heading">
        <div className="container">
          <div className="closing-card">
            <div className="closing-copy">
              <h2 id="closing-heading" className="closing-heading">
                Let’s find your next{' '}
                <span className="editorial-accent">helping hand.</span>
              </h2>
              <a
                href="#providers"
                className="btn-light"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreAll();
                }}
              >
                <span>Browse all providers</span>
                <ArrowUpRight size={17} strokeWidth={2} className="btn-arrow" aria-hidden="true" />
              </a>
            </div>
            <div className="closing-visual">
              <ClosingCtaIllustration />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
