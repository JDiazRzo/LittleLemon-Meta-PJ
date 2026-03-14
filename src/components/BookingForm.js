import React, { useEffect, useState } from 'react';
import { fetchAPI } from '../utils/api';
import { validateBookingForm, isFormValid } from '../utils/validation';
import './BookingForm.css';

// Today's date in YYYY-MM-DD format for min attribute
function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

/**
 * BookingForm component.
 * Handles table reservation with full validation and accessible markup.
 *
 * Props:
 *  - onSubmit: function(formData) => void
 */
function BookingForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2,
    occasion: '',
    seating: 'indoor',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [availableTimes, setAvailableTimes] = useState([]);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Fetch available times when date changes
  useEffect(() => {
    if (formData.date) {
      const times = fetchAPI(new Date(formData.date));
      setAvailableTimes(times);
      // Reset time if no longer available
      if (!times.includes(formData.time)) {
        setFormData((prev) => ({ ...prev, time: '' }));
      }
    } else {
      setAvailableTimes([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.date]);

  // Validate on change if field was already touched
  useEffect(() => {
    if (Object.keys(touched).length > 0) {
      const validationErrors = validateBookingForm(formData);
      // Only show errors for touched fields
      const filteredErrors = {};
      Object.keys(validationErrors).forEach((key) => {
        if (touched[key]) filteredErrors[key] = validationErrors[key];
      });
      setErrors(filteredErrors);
    }
  }, [formData, touched]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validateBookingForm(formData);
    if (!isFormValid(validationErrors)) {
      setErrors(validationErrors);
      // Focus on first error field
      const firstError = Object.keys(validationErrors)[0];
      const el = document.getElementById(firstError);
      if (el) el.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldError = (name) => errors[name] ? (
    <span
      id={`${name}-error`}
      className="form-error"
      role="alert"
      aria-live="polite"
    >
      {errors[name]}
    </span>
  ) : null;

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table reservation form"
      noValidate
    >
      {/* ── Section 1: Reservation Details ─────────────── */}
      <fieldset className="form-section">
        <legend>Reservation Details</legend>

        {/* Date */}
        <div className={`form-group ${errors.date ? 'has-error' : ''}`}>
          <label htmlFor="date">
            Date <span aria-hidden="true" className="required">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            min={getTodayString()}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-describedby={errors.date ? 'date-error' : undefined}
            aria-invalid={!!errors.date}
          />
          {fieldError('date')}
        </div>

        {/* Time */}
        <div className={`form-group ${errors.time ? 'has-error' : ''}`}>
          <label htmlFor="time">
            Time <span aria-hidden="true" className="required">*</span>
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-describedby={errors.time ? 'time-error' : 'time-hint'}
            aria-invalid={!!errors.time}
            disabled={availableTimes.length === 0}
          >
            <option value="">-- Select a time --</option>
            {availableTimes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {availableTimes.length === 0 && (
            <span id="time-hint" className="form-hint">
              Please select a date first to see available times.
            </span>
          )}
          {fieldError('time')}
        </div>

        {/* Guests */}
        <div className={`form-group ${errors.guests ? 'has-error' : ''}`}>
          <label htmlFor="guests">
            Number of Guests <span aria-hidden="true" className="required">*</span>
          </label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            min="1"
            max="10"
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-describedby={errors.guests ? 'guests-error' : 'guests-hint'}
            aria-invalid={!!errors.guests}
          />
          <span id="guests-hint" className="form-hint">Between 1 and 10 guests.</span>
          {fieldError('guests')}
        </div>

        {/* Occasion */}
        <div className="form-group">
          <label htmlFor="occasion">Occasion (optional)</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">-- None --</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="business">Business Dinner</option>
            <option value="date">Date Night</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Seating preference */}
        <div className="form-group" role="group" aria-labelledby="seating-label">
          <span id="seating-label" className="form-label">Seating Preference</span>
          <div className="radio-group">
            {['indoor', 'outdoor', 'bar'].map((option) => (
              <label key={option} className="radio-label">
                <input
                  type="radio"
                  name="seating"
                  value={option}
                  checked={formData.seating === option}
                  onChange={handleChange}
                  aria-label={option.charAt(0).toUpperCase() + option.slice(1)}
                />
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      {/* ── Section 2: Personal Information ─────────────── */}
      <fieldset className="form-section">
        <legend>Your Information</legend>

        <div className="form-row">
          {/* First Name */}
          <div className={`form-group ${errors.firstName ? 'has-error' : ''}`}>
            <label htmlFor="firstName">
              First Name <span aria-hidden="true" className="required">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="given-name"
              aria-required="true"
              aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              aria-invalid={!!errors.firstName}
            />
            {fieldError('firstName')}
          </div>

          {/* Last Name */}
          <div className={`form-group ${errors.lastName ? 'has-error' : ''}`}>
            <label htmlFor="lastName">
              Last Name <span aria-hidden="true" className="required">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="family-name"
              aria-required="true"
              aria-describedby={errors.lastName ? 'lastName-error' : undefined}
              aria-invalid={!!errors.lastName}
            />
            {fieldError('lastName')}
          </div>
        </div>

        {/* Email */}
        <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
          <label htmlFor="email">
            Email <span aria-hidden="true" className="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
            aria-required="true"
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={!!errors.email}
          />
          {fieldError('email')}
        </div>

        {/* Phone */}
        <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
          <label htmlFor="phone">Phone (optional)</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="tel"
            aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
            aria-invalid={!!errors.phone}
          />
          <span id="phone-hint" className="form-hint">
            Format: (555) 555-0123
          </span>
          {fieldError('phone')}
        </div>

        {/* Special Requests */}
        <div className="form-group">
          <label htmlFor="specialRequests">Special Requests (optional)</label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            onBlur={handleBlur}
            rows={4}
            maxLength={400}
            placeholder="Allergies, accessibility needs, high chair, etc."
            aria-describedby="specialRequests-counter"
          />
          <span id="specialRequests-counter" className="form-hint char-counter">
            {formData.specialRequests.length}/400
          </span>
        </div>
      </fieldset>

      {/* Required fields note */}
      <p className="form-required-note" aria-live="off">
        <span aria-hidden="true" className="required">*</span> Required fields
      </p>

      {/* Submit */}
      <button
        type="submit"
        className="btn-submit"
        disabled={submitting}
        aria-busy={submitting}
        aria-label={submitting ? 'Submitting reservation, please wait' : 'Reserve Table'}
      >
        {submitting ? 'Submitting…' : 'Reserve Table'}
      </button>
    </form>
  );
}

export default BookingForm;
