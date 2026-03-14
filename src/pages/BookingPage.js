import React, { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { submitAPI } from '../utils/api';
import './BookingPage.css';

/**
 * Reducer to manage available times state.
 * Accepts action { type: 'UPDATE_TIMES', payload: string[] }
 */
export function timesReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return action.payload;
    default:
      return state;
  }
}

/**
 * BookingPage component.
 * Wraps the BookingForm, handles submission, and navigates to confirmation.
 */
function BookingPage() {
  const navigate = useNavigate();
  // Managed via useReducer as required by the capstone spec
  const [availableTimes, dispatch] = useReducer(timesReducer, []);

  /**
   * Handles form submission.
   * Calls submitAPI and navigates to confirmation on success.
   * @param {Object} formData
   */
  const handleSubmit = (formData) => {
    const success = submitAPI(formData);
    if (success) {
      navigate('/confirmation', { state: { booking: formData } });
    } else {
      alert('We are sorry, we could not complete your reservation. Please try again or call us at (312) 555-0123.');
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-page__hero">
        <div className="booking-page__hero-inner">
          <h1>Reserve a Table</h1>
          <p>
            Book your table at Little Lemon and let us take care of the rest.
            All reservations receive a confirmation email.
          </p>
        </div>
      </div>

      <div className="booking-page__content">
        <aside className="booking-page__info" aria-label="Restaurant information">
          <div className="info-card">
            <h2>Good to Know</h2>
            <ul role="list">
              <li>
                <span aria-hidden="true">📍</span>
                742 Evergreen Terrace, Chicago, IL
              </li>
              <li>
                <span aria-hidden="true">📞</span>
                <a href="tel:+13125550123">(312) 555-0123</a>
              </li>
              <li>
                <span aria-hidden="true">🕔</span>
                Mon – Fri: 5:00 PM – 10:00 PM
              </li>
              <li>
                <span aria-hidden="true">🕔</span>
                Sat: 4:00 PM – 11:00 PM
              </li>
              <li>
                <span aria-hidden="true">🕔</span>
                Sun: 4:00 PM – 9:00 PM
              </li>
            </ul>
          </div>

          <div className="info-card">
            <h2>Reservation Policy</h2>
            <ul role="list">
              <li>
                <span aria-hidden="true">👥</span>
                Max 10 guests per online booking
              </li>
              <li>
                <span aria-hidden="true">⏰</span>
                Please arrive within 15 minutes of your reservation
              </li>
              <li>
                <span aria-hidden="true">❌</span>
                Cancellations must be made 24h in advance
              </li>
              <li>
                <span aria-hidden="true">🎂</span>
                Mention special occasions in the notes
              </li>
            </ul>
          </div>
        </aside>

        <section className="booking-page__form" aria-labelledby="booking-form-heading">
          <h2 id="booking-form-heading" className="sr-only">Booking Form</h2>
          <BookingForm
            onSubmit={handleSubmit}
            availableTimes={availableTimes}
            dispatch={dispatch}
          />
        </section>
      </div>
    </div>
  );
}

export default BookingPage;
