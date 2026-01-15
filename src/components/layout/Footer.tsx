'use client';

import Link from 'next/link';

const footerLinks = {
    discover: [
        { label: 'All Artworks', href: '/discover' },
        { label: 'Featured', href: '/discover?featured=true' },
        { label: 'New Arrivals', href: '/discover?sort=newest' },
    ],
    artForms: [
        { label: 'Madhubani', href: '/discover/madhubani' },
        { label: 'Warli', href: '/discover/warli' },
        { label: 'Pattachitra', href: '/discover/pattachitra' },
        { label: 'Kalamkari', href: '/discover/kalamkari' },
        { label: 'Gond Art', href: '/discover/gond' },
    ],
    states: [
        { label: 'Bihar', href: '/states/bihar' },
        { label: 'Maharashtra', href: '/states/maharashtra' },
        { label: 'Odisha', href: '/states/odisha' },
        { label: 'Rajasthan', href: '/states/rajasthan' },
    ],
    about: [
        { label: 'Our Story', href: '/about' },
        { label: 'The Artisans', href: '/artisans' },
        { label: 'Contact', href: '/contact' },
    ],
};

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Brand Section */}
                <div className="footer-brand">
                    <Link href="/" className="footer-logo">
                        <span className="logo-text">Qala</span>
                    </Link>
                    <p className="footer-tagline">
                        A living digital museum celebrating India&apos;s timeless artisan heritage.
                        Each piece tells a story of generations, traditions, and the soul of its maker.
                    </p>
                </div>

                {/* Links Grid */}
                <div className="footer-links">
                    <div className="footer-column">
                        <h4>Discover</h4>
                        <ul>
                            {footerLinks.discover.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Art Forms</h4>
                        <ul>
                            {footerLinks.artForms.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>States</h4>
                        <ul>
                            {footerLinks.states.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>About</h4>
                        <ul>
                            {footerLinks.about.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">
                    <p className="copyright">
                        © {new Date().getFullYear()} Qala. Preserving India&apos;s artistic heritage.
                    </p>
                    <p className="made-with">
                        Made with reverence for tradition
                    </p>
                </div>
            </div>

            <style jsx>{`
        .footer {
          background: var(--deep-brown);
          color: var(--cream);
          padding: 4rem 0 2rem;
          margin-top: auto;
        }

        .footer-container {
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 0 clamp(1rem, 4vw, 2rem);
        }

        .footer-brand {
          margin-bottom: 3rem;
          max-width: 400px;
        }

        .footer-logo {
          display: inline-block;
          margin-bottom: 1rem;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-size: 2rem;
          color: var(--ivory);
        }

        .footer-tagline {
          font-size: 0.9375rem;
          line-height: 1.7;
          color: var(--cream);
          opacity: 0.8;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          margin-bottom: 3rem;
        }

        @media (min-width: 768px) {
          .footer-links {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .footer-column h4 {
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--warm-gold);
          margin-bottom: 1.25rem;
        }

        .footer-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-column li {
          margin-bottom: 0.75rem;
        }

        .footer-column a {
          font-size: 0.875rem;
          color: var(--cream);
          opacity: 0.7;
          transition: opacity 0.3s ease;
        }

        .footer-column a:hover {
          opacity: 1;
          color: var(--ivory);
        }

        .footer-bottom {
          border-top: 1px solid rgba(232, 228, 219, 0.15);
          padding-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          text-align: center;
        }

        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
        }

        .copyright,
        .made-with {
          font-size: 0.8125rem;
          color: var(--cream);
          opacity: 0.5;
        }
      `}</style>
        </footer>
    );
}
