import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import './ConfirmationPage.css';

/**
 * ConfirmationPage component.
 * Displayed after a successful table reservation.
 * Reads booking data from router location state.
 */
function ConfirmationPage() {
  const location = useLocation();
  const booking = location.state?.booking;

  // Guard: if accessed directly without booking data, redirect home
  if (!booking) {
    return <Navigate to="/" replace />;
  }

  const {
    firstName,
    lastName,
    date,
    time,
    guests,
    occasion,
    seating,
    email,
    specialRequests,
  } = booking;

  // Format date nicely
  const formattedDate = new Date(date + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="confirmation-page">
      <div className="confirmation-card" role="main" aria-labelledby="confirmation-heading">
        {/* Success icon */}
        <div className="confirmation-card__icon" aria-hidden="true">✅</div>

        <h1 id="confirmation-heading">Reservation Confirmed!</h1>
        <p className="confirmation-card__intro">
          Thank you, <strong>{firstName} {lastName}</strong>! Your table has been reserved at Little Lemon.
          A confirmation has been sent to <strong>{email}</strong>.
        </p>

        {/* Booking Summary */}
        <section className="confirmation-summary" aria-label="Booking summary">
          <h2>Your Booking Details</h2>
          <dl>
            <div className="summary-row">
              <dt>📅 Date</dt>
              <dd>{formattedDate}</dd>
            </div>
            <div className="summary-row">
              <dt>🕔 Time</dt>
              <dd>{time}</dd>
            </div>
            <div className="summary-row">
              <dt>👥 Guests</dt>
              <dd>{guests} {parseInt(guests, 10) === 1 ? 'guest' : 'guests'}</dd>
            </div>
            <div className="summary-row">
              <dt>🪑 Seating</dt>
              <dd>{seating.charAt(0).toUpperCase() + seating.slice(1)}</dd>
            </div>
            {occasion && (
              <div className="summary-row">
                <dt>🎉 Occasion</dt>
                <dd>{occasion.charAt(0).toUpperCase() + occasion.slice(1)}</dd>
              </div>
            )}
            {specialRequests && (
              <div className="summary-row">
                <dt>📝 Notes</dt>
                <dd>{specialRequests}</dd>
              </div>
            )}
          </dl>
        </section>

        {/* Reminder */}
        <aside className="confirmation-reminder" aria-label="Reminder">
          <p>
            <strong>Remember:</strong> Please arrive within 15 minutes of your reservation time.
            To cancel or modify, call us at{' '}
            <a href="tel:+13125550123">(312) 555-0123</a> at least 24 hours in advance.
          </p>
        </aside>

        {/* Actions */}
        <div className="confirmation-actions">
          <Link to="/" className="btn-home" aria-label="Return to homepage">
            ← Back to Home
          </Link>
          <Link to="/booking" className="btn-another" aria-label="Make another reservation">
            Make Another Reservation
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationPage;
