import { useState, useEffect } from 'react';
import { MapPin, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Properties', href: '#properties' },
  { label: 'Director', href: '#director' },
  { label: 'Contact', href: '#contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <MapPin size={18} strokeWidth={2.5} />
          </span>
          <span className="brand-text">
            <span className="brand-name">Onile Ventures</span>
            <span className="brand-tag">Land &amp; Property</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <a href="#contact" className="header-cta">
          Book a consultation
        </a>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="nav-mobile" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-mobile-cta" onClick={() => setOpen(false)}>
            Book a consultation
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
