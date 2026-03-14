/**
 * Validates the booking form fields.
 * @param {Object} formData - The form data to validate
 * @returns {Object} - Object containing error messages per field
 */
export function validateBookingForm(formData) {
  const errors = {};

  // Validate date
  if (!formData.date) {
    errors.date = 'Please select a date.';
  } else {
    const selected = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.date = 'Date cannot be in the past.';
    }
  }

  // Validate time
  if (!formData.time) {
    errors.time = 'Please select a time.';
  }

  // Validate guests
  const guests = parseInt(formData.guests, 10);
  if (!formData.guests) {
    errors.guests = 'Please specify the number of guests.';
  } else if (isNaN(guests) || guests < 1) {
    errors.guests = 'At least 1 guest is required.';
  } else if (guests > 10) {
    errors.guests = 'Maximum 10 guests allowed. For larger groups, please call us.';
  }

  // Validate occasion (optional, no error if empty)

  // Validate first name
  if (!formData.firstName || formData.firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters.';
  }

  // Validate last name
  if (!formData.lastName || formData.lastName.trim().length < 2) {
    errors.lastName = 'Last name must be at least 2 characters.';
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email) {
    errors.email = 'Email is required.';
  } else if (!emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  // Validate phone (optional but must be valid if provided)
  if (formData.phone) {
    const phoneRegex = /^[+]?[\d\s\-().]{7,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }
  }

  return errors;
}

/**
 * Checks if a form is valid (no errors).
 * @param {Object} errors
 * @returns {boolean}
 */
export function isFormValid(errors) {
  return Object.keys(errors).length === 0;
}
