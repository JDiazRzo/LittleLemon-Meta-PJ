import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

/**
 * Header component with responsive navigation menu.
 * Includes skip-to-content link for accessibility.
 */
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header" role="banner">
      {/* Accessibility: skip navigation link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="header__inner">
        {/* Logo */}
        <Link to="/" className="header__logo" aria-label="Little Lemon – Go to homepage">
          <span className="logo-circle" aria-hidden="true">🍋</span>
          <span className="logo-text">
            <span className="logo-name">Little Lemon</span>
            <span className="logo-tagline">Chicago</span>
          </span>
        </Link>

        {/* Hamburger button for mobile */}
        <button
          className={`header__hamburger ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation */}
        <nav
          id="main-nav"
          className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul role="list">
            <li>
              <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/booking" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>
                Reservations
              </NavLink>
            </li>
            <li>
              <a href="#menu" onClick={closeMenu}>Menu</a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu}>About</a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
