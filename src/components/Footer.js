import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

/**
 * Footer component with contact info, navigation links, and social links.
 */
function Footer() {
  return (
    <footer className="footer" role="contentinfo" id="contact">
      <div className="footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <span className="footer__emoji" aria-hidden="true">🍋</span>
          <h2 className="footer__name">Little Lemon</h2>
          <p className="footer__city">Chicago</p>
          <p className="footer__desc">
            A family-owned Mediterranean restaurant focused on traditional recipes served with a modern twist.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <h3 className="footer__section-title">Navigation</h3>
          <ul role="list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        {/* Contact */}
        <address className="footer__contact">
          <h3 className="footer__section-title">Contact</h3>
          <ul role="list">
            <li>
              <a href="tel:+13125550123" aria-label="Call us at 312-555-0123">
                📞 (312) 555-0123
              </a>
            </li>
            <li>
              <a href="mailto:hello@littlelemon.com" aria-label="Email us">
                ✉️ hello@littlelemon.com
              </a>
            </li>
            <li>📍 742 Evergreen Terrace, Chicago, IL</li>
          </ul>
        </address>

        {/* Hours */}
        <div className="footer__hours">
          <h3 className="footer__section-title">Hours</h3>
          <ul role="list">
            <li>Mon – Fri: 5:00 PM – 10:00 PM</li>
            <li>Saturday: 4:00 PM – 11:00 PM</li>
            <li>Sunday: 4:00 PM – 9:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
