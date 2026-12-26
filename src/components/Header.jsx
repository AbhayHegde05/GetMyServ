import React from 'react';
import { House } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'providers', label: 'Providers', href: '#providers' },
  { id: 'saved', label: 'Saved', href: '#saved' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

export function Header({ route, savedCount }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="GetMyServ home">
          <span className="brand-mark" aria-hidden="true">
            <House size={19} strokeWidth={2.2} />
          </span>
          <span className="brand-name">GetMyServ</span>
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
              >
                <span>{item.label}</span>
                {showCount && <span className="nav-count" aria-label={`${savedCount} saved`}>{savedCount}</span>}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
