import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services.js';
import { ServiceIllustration } from '../illustrations/ServiceIllustration.jsx';

/**
 * Editorial horizontal service discovery carousel using CSS scroll-snap,
 * pointer drag-to-scroll, keyboard navigation, and restrained prev/next buttons.
 * Zero extra WebGL contexts.
 */
export function ServiceCarousel({ onSelectCategory }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  function updateButtons() {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }

  useEffect(() => {
    updateButtons();
    const el = trackRef.current;
    if (!el) return undefined;
    el.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    return () => {
      el.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, []);

  function scrollByCard(direction) {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector('.service-slide');
    const step = slide ? slide.getBoundingClientRect().width + 20 : 320;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function handlePointerDown(e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false
    };
  }

  function handlePointerMove(e) {
    const d = dragState.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) {
      d.moved = true;
      trackRef.current?.classList.add('is-dragging');
    }
    if (d.moved && trackRef.current) {
      trackRef.current.scrollLeft = d.startScroll - dx;
    }
  }

  function handlePointerUp() {
    dragState.current.active = false;
    trackRef.current?.classList.remove('is-dragging');
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 0);
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByCard(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByCard(-1);
    }
  }

  return (
    <section
      id="services-showcase"
      className="services-section"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="section-top-row">
          <div>
            <span className="eyebrow">Explore by room</span>
            <h2 id="services-heading" className="section-heading">
              Every corner, <span className="editorial-accent">covered.</span>
            </h2>
            <p className="section-sub">Explore services for the spaces you live in.</p>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn"
              aria-label="Previous service"
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
            >
              <ArrowLeft size={18} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Next service"
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
            >
              <ArrowRight size={18} strokeWidth={1.9} />
            </button>
          </div>
        </div>

        <div className="carousel-track-wrap">
          <div
            ref={trackRef}
            className="carousel-track"
            role="region"
            aria-label="Service categories"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {SERVICE_CATEGORIES.map((service) => (
              <button
                key={service.id}
                type="button"
                className="service-slide"
                style={{ backgroundColor: service.bg }}
                aria-label={`Browse ${service.id} providers`}
                onClick={() => {
                  if (dragState.current.moved) return;
                  onSelectCategory(service.id);
                }}
              >
                <span className="service-slide-num">{service.num}</span>
                <div className="service-slide-visual">
                  <ServiceIllustration category={service.id} variant={0} />
                </div>
                <div className="service-slide-foot">
                  <div>
                    <h3 className="service-slide-title">{service.id}</h3>
                    <p className="service-slide-desc">{service.tagline}</p>
                  </div>
                  <span className="service-slide-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={2} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
