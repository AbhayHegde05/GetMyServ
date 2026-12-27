import React from 'react';
import { BrandMark } from '../shared/BrandMark.jsx';

export function Footer({ onNavigate }) {
  function handleClick(event, targetRoute) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    if (onNavigate) {
      event.preventDefault();
      onNavigate(targetRoute);
    }
  }

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home" onClick={(e) => handleClick(e, 'home')}>
          <BrandMark />
          <span className="footer-wordmark">GetMyServ</span>
        </a>

        <nav className="footer-links" aria-label="Footer">
          <a href="#home" onClick={(e) => handleClick(e, 'home')}>Home</a>
          <a href="#providers" onClick={(e) => handleClick(e, 'providers')}>Providers</a>
          <a href="#saved" onClick={(e) => handleClick(e, 'saved')}>Saved</a>
          <a href="#contact" onClick={(e) => handleClick(e, 'contact')}>Contact</a>
        </nav>

        <p className="footer-note">
          Fictional sample listings for demonstration. No bookings or data transmission.
        </p>
      </div>
    </footer>
  );
}
