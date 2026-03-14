/**
 * Simulates fetching available booking times from an API.
 * Returns a list of time slots based on the selected date.
 * @param {Date} date - The selected date
 * @returns {string[]} - Array of available time strings
 */
export function fetchAPI(date) {
  const allTimes = [
    '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30', '22:00',
  ];

  // Use the date seed to simulate different availability per day
  const seed = date instanceof Date ? date.getDate() : new Date(date).getDate();
  return allTimes.filter((_, index) => (index + seed) % 3 !== 0);
}

/**
 * Simulates submitting a booking to an API.
 * @param {Object} formData - The booking form data
 * @returns {boolean} - true if submission was successful
 */
export function submitAPI(formData) {
  // Simulate a 90% success rate
  return Math.random() < 0.9;
}
