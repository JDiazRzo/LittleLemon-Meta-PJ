/**
 * Simulates fetching available booking times from an API.
 * Returns a list of time slots based on the selected date.
 */
export function fetchAPI(date) {
  const allTimes = [
    '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30', '22:00',
  ];

  
  const seed = date instanceof Date ? date.getDate() : new Date(date).getDate();
  return allTimes.filter((_, index) => (index + seed) % 3 !== 0);
}


export function submitAPI(formData) {

  return Math.random() < 0.9;
}
