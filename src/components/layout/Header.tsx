'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/discover', label: 'Discover' },
  { href: '/states', label: 'States' },
  { href: '/art-forms', label: 'Art Forms' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-pill">
        {/* Left Links */}
        <nav className="nav-group left">
          <Link href="/discover" className={`nav-link ${pathname === '/discover' ? 'active' : ''}`}>
            Discover
          </Link>
          <Link href="/states" className={`nav-link ${pathname === '/states' ? 'active' : ''}`}>
            States
          </Link>
        </nav>

        {/* Center - Logo */}
        <Link href="/" className="logo">
          <span className="logo-text">Qala</span>
        </Link>

        {/* Right Links */}
        <nav className="nav-group right">
          <Link href="/art-forms" className={`nav-link ${pathname === '/art-forms' ? 'active' : ''}`}>
            Art Forms
          </Link>
          <Link href="/about" className={`nav-link ${pathname === '/about' ? 'active' : ''}`}>
            About
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <nav>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1rem 1.5rem;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .header.scrolled {
          padding: 0.75rem 1.5rem;
        }

        /* Floating Pill Navbar */
        .navbar-pill {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 2.5rem;
          background: white;
          border-radius: 100px;
          box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          position: relative;
        }

        .header.scrolled .navbar-pill {
          padding: 0.625rem 2.5rem;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        /* Nav Groups */
        .nav-group {
          display: none;
          align-items: center;
          gap: 2.5rem;
          flex: 1;
        }

        .nav-group.left {
          justify-content: flex-end;
          padding-right: 2rem;
        }

        .nav-group.right {
          justify-content: flex-start;
          padding-left: 2rem;
        }

        @media (min-width: 768px) {
          .nav-group {
            display: flex;
          }
        }

        .nav-link {
          font-size: 0.9375rem;
          font-weight: 500;
          color: var(--text-primary);
          transition: color 0.2s ease;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }

        .nav-link:hover {
          color: var(--terracotta);
        }

        .nav-link.active {
          color: var(--terracotta);
        }

        /* Center Logo */
        .logo {
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        @media (max-width: 767px) {
          .logo {
            flex: 1;
            justify-content: flex-start;
          }
        }

        .logo-text {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 500;
          color: var(--deep-brown);
          letter-spacing: -0.02em;
        }

        /* Mobile Menu Button */
        .mobile-menu-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: background 0.2s ease;
          margin-left: auto;
        }

        @media (min-width: 768px) {
          .mobile-menu-btn {
            display: none;
          }
        }

        .hamburger {
          width: 22px;
          height: 14px;
          position: relative;
        }

        .hamburger span {
          display: block;
          position: absolute;
          height: 2px;
          width: 100%;
          background: var(--deep-brown);
          left: 0;
          transition: all 0.3s ease;
          border-radius: 1px;
        }

        .hamburger span:nth-child(1) { top: 0; }
        .hamburger span:nth-child(2) { top: 6px; width: 70%; }
        .hamburger span:nth-child(3) { top: 12px; }

        .hamburger.open span:nth-child(1) {
          top: 6px;
          transform: rotate(45deg);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
          width: 0;
        }

        .hamburger.open span:nth-child(3) {
          top: 6px;
          transform: rotate(-45deg);
        }

        /* Mobile Navigation */
        .mobile-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: white;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          padding-top: 100px;
          z-index: -1;
        }

        .mobile-nav.open {
          opacity: 1;
          visibility: visible;
        }

        .mobile-nav nav {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 2rem;
        }

        .mobile-nav-link {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--deep-brown);
          padding: 1rem 2rem;
          transition: color 0.2s ease;
        }

        .mobile-nav-link:hover {
          color: var(--terracotta);
        }
      `}</style>
    </header>
  );
}
