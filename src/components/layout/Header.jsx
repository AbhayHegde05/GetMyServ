import React, { useEffect, useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { BrandMark } from '../shared/BrandMark.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'providers', label: 'Providers', href: '#providers' },
  { id: 'saved', label: 'Saved', href: '#saved' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

export function Header({ route, savedCount, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  function handleNavClick(event, targetRoute) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    if (onNavigate) {
      event.preventDefault();
      setMenuOpen(false);
      onNavigate(targetRoute);
    }
  }

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="container header-inner">
        <a
          className="brand"
          href="#home"
          aria-label="GetMyServ home"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <BrandMark />
          <span className="brand-name">
            GetMy<span>Serv</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = route === item.id;
            const showCount = item.id === 'saved' && savedCount > 0;
            return (
              <a
                key={item.id}
                href={item.href}
                className={isActive ? 'nav-link active' : 'nav-link'}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                <span>{item.label}</span>
                {showCount && (
                  <span className="nav-count" aria-label={`${savedCount} saved`}>
                    {savedCount}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="nav-right">
          <a
            href="#saved"
            className={savedCount > 0 ? 'header-saved-shortcut has-items' : 'header-saved-shortcut'}
            aria-label={savedCount > 0 ? `Saved providers (${savedCount})` : 'Saved providers'}
            onClick={(e) => handleNavClick(e, 'saved')}
          >
            <Heart size={17} strokeWidth={1.9} aria-hidden="true" />
            {savedCount > 0 && <span>{savedCount}</span>}
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.9} /> : <Menu size={20} strokeWidth={1.9} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-panel" className="mobile-nav-panel" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = route === item.id;
            const showCount = item.id === 'saved' && savedCount > 0;
            return (
              <a
                key={item.id}
                href={item.href}
                className={isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                <span>{item.label}</span>
                {showCount && <span className="nav-count">{savedCount}</span>}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
