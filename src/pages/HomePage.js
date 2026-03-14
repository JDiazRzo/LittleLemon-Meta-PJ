import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

// ── Specials Data ─────────────────────────────────────────
const specials = [
  {
    id: 1,
    name: 'Greek Salad',
    price: '$12.99',
    description: 'The famous Greek salad of crispy lettuce, peppers, olives, and our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    emoji: '🥗',
    category: 'Starters',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    emoji: '🍞',
    category: 'Starters',
  },
  {
    id: 3,
    name: 'Lemon Dessert',
    price: '$4.99',
    description: "This comes straight from Grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    emoji: '🍋',
    category: 'Desserts',
  },
];

// ── Testimonials Data ─────────────────────────────────────
const testimonials = [
  {
    id: 1,
    name: 'Maria C.',
    rating: 5,
    text: 'Absolutely incredible food and atmosphere. The Greek salad is the best I\'ve ever had outside of Greece!',
    avatar: '👩',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    text: 'We celebrated our anniversary here and it was perfect. The staff was attentive and the lemon dessert is divine.',
    avatar: '👨',
  },
  {
    id: 3,
    name: 'Sofia R.',
    rating: 4,
    text: 'Great ambiance, fresh ingredients, and generous portions. Will definitely come back for the bruschetta.',
    avatar: '👩‍🦰',
  },
  {
    id: 4,
    name: 'David M.',
    rating: 5,
    text: 'A hidden gem in Chicago. Book early – it fills up fast. The online reservation system made it super easy.',
    avatar: '👨‍🦱',
  },
];

// ── Star Rating Helper ─────────────────────────────────────
function StarRating({ rating, max = 5 }) {
  return (
    <span aria-label={`${rating} out of ${max} stars`} role="img">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} aria-hidden="true">{i < rating ? '★' : '☆'}</span>
      ))}
    </span>
  );
}

// ── HomePage Component ────────────────────────────────────
function HomePage() {
  return (
    <div className="home-page">

      {/* ── Hero ─────────────────────────────────── */}
      <section className="hero" aria-label="Hero section">
        <div className="hero__content">
          <h1 className="hero__title">Little Lemon</h1>
          <p className="hero__subtitle">Chicago</p>
          <p className="hero__desc">
            We are a family-owned Mediterranean restaurant, focused on traditional
            recipes served with a modern twist. Come taste the authentic flavors
            of the Mediterranean right in the heart of Chicago.
          </p>
          <Link to="/booking" className="btn-hero" aria-label="Reserve a table at Little Lemon">
            Reserve a Table
          </Link>
        </div>
        <div className="hero__image" aria-hidden="true">
          <div className="hero__image-inner">
            <span className="hero__emoji">🍋</span>
            <span className="hero__emoji-sm">🥗</span>
            <span className="hero__emoji-sm2">🍞</span>
          </div>
        </div>
      </section>

      {/* ── Weekly Specials ───────────────────────── */}
      <section className="specials" aria-labelledby="specials-heading" id="menu">
        <div className="section-inner">
          <div className="section-header">
            <h2 id="specials-heading">This Week's Specials</h2>
            <Link to="/booking" className="btn-outline" aria-label="View our full menu">
              Online Menu
            </Link>
          </div>

          <ul className="specials-grid" role="list">
            {specials.map((item) => (
              <li key={item.id} className="special-card">
                <div className="special-card__image" aria-hidden="true">
                  <span className="special-card__emoji">{item.emoji}</span>
                  <span className="special-card__category">{item.category}</span>
                </div>
                <div className="special-card__body">
                  <div className="special-card__title-row">
                    <h3>{item.name}</h3>
                    <span className="special-card__price">{item.price}</span>
                  </div>
                  <p>{item.description}</p>
                  <a href="#menu" className="special-card__link" aria-label={`Order ${item.name} for delivery`}>
                    Order for delivery 🛵
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────── */}
      <section className="testimonials" aria-labelledby="testimonials-heading">
        <div className="section-inner">
          <h2 id="testimonials-heading">What Our Customers Say</h2>
          <ul className="testimonials-grid" role="list">
            {testimonials.map((t) => (
              <li key={t.id} className="testimonial-card">
                <div className="testimonial-card__rating">
                  <StarRating rating={t.rating} />
                </div>
                <div className="testimonial-card__author">
                  <span className="testimonial-card__avatar" aria-hidden="true">{t.avatar}</span>
                  <strong>{t.name}</strong>
                </div>
                <p className="testimonial-card__text">"{t.text}"</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── About ────────────────────────────────── */}
      <section className="about" aria-labelledby="about-heading" id="about">
        <div className="section-inner about__inner">
          <div className="about__text">
            <h2 id="about-heading">About Little Lemon</h2>
            <p>
              Little Lemon opened in 1995 when cousins Mario and Adrian decided to pursue their shared dream of owning a restaurant. To craft a menu, the two kept coming back to their shared Mediterranean heritage and the best meals they had experienced growing up.
            </p>
            <p>
              Today, the restaurant combines the best of authentic Mediterranean cuisine with a modern Chicago flair. Our chefs travel annually to source the best ingredients and bring new inspiration to the menu.
            </p>
          </div>
          <div className="about__image" aria-hidden="true">
            <div className="about__image-box">
              <span>👨‍🍳</span>
              <span>👩‍🍳</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default HomePage;
