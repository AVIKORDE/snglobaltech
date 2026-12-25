import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { categories } from '../../data/categories';
import './Footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo">
            <span className="site-footer__logo-mark" aria-hidden="true">
              <img src="/images/site/logo-mark.png" alt="" width="36" height="36" decoding="async" />
            </span>
            {siteConfig.name}
          </Link>
          <p className="site-footer__tagline">{siteConfig.tagline}</p>
          <p className="site-footer__desc">{siteConfig.description}</p>
        </div>

        <nav className="site-footer__col" aria-label="Quick links">
          <h3 className="site-footer__heading">Quick Links</h3>
          <ul>
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="Product categories">
          <h3 className="site-footer__heading">Products</h3>
          <ul>
            {categories.map((c) => (
              <li key={c.key}>
                <Link to={`/products?category=${c.key}`}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__col site-footer__contact">
          <h3 className="site-footer__heading">Contact</h3>
          <ul>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${contact.phonePrimary.replace(/\s/g, '')}`}>{contact.phonePrimary}</a>
            </li>
            {contact.phoneSecondary && (
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${contact.phoneSecondary.replace(/\s/g, '')}`}>{contact.phoneSecondary}</a>
              </li>
            )}
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <address className="site-footer__address">
                {contact.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>
            &copy; {year} {siteConfig.name}. All Rights Reserved.
          </p>
          <p className="site-footer__legal">Nature&rsquo;s purity, delivered worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
