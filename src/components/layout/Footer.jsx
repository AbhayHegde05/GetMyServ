import React from 'react';
import { BrandMark } from '../shared/BrandMark.jsx';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home">
          <BrandMark />
          <span className="footer-wordmark">GetMyServ</span>
        </a>

        <nav className="footer-links" aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#providers">Providers</a>
          <a href="#saved">Saved</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="footer-note">
          Fictional sample listings for demonstration. No bookings or data transmission.
        </p>
      </div>
    </footer>
  );
}
