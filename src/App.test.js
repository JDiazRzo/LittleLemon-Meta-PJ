import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import BookingForm from './components/BookingForm';
import { validateBookingForm, isFormValid } from './utils/validation';
import { fetchAPI, submitAPI } from './utils/api';
import { timesReducer } from './pages/BookingPage';

/* ── 1. API ─────────────────────────────────── */
describe('fetchAPI', () => {
  test('returns an array of time strings', () => {
    const times = fetchAPI(new Date('2025-06-15'));
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test('returns different times for different dates', () => {
    const t1 = fetchAPI(new Date('2025-06-01'));
    const t2 = fetchAPI(new Date('2025-06-02'));
    expect(t1).not.toEqual(t2);
  });

  test('all times match HH:MM format', () => {
    fetchAPI(new Date('2025-07-20')).forEach((t) => {
      expect(t).toMatch(/^\d{2}:\d{2}$/);
    });
  });
});

describe('submitAPI', () => {
  test('returns a boolean', () => {
    expect(typeof submitAPI({})).toBe('boolean');
  });
});

/* ── 2. Validation ──────────────────────────── */
describe('validateBookingForm', () => {
  const valid = {
    date: '2099-12-31', time: '19:00', guests: 2,
    firstName: 'Maria', lastName: 'Garcia',
    email: 'maria@example.com', phone: '',
  };

  test('no errors for valid data', () => {
    expect(Object.keys(validateBookingForm(valid))).toHaveLength(0);
  });
  test('error when date missing', () => {
    expect(validateBookingForm({ ...valid, date: '' }).date).toBeDefined();
  });
  test('error when date is past', () => {
    expect(validateBookingForm({ ...valid, date: '2000-01-01' }).date).toBeDefined();
  });
  test('error when time missing', () => {
    expect(validateBookingForm({ ...valid, time: '' }).time).toBeDefined();
  });
  test('error when guests = 0', () => {
    expect(validateBookingForm({ ...valid, guests: 0 }).guests).toBeDefined();
  });
  test('error when guests > 10', () => {
    expect(validateBookingForm({ ...valid, guests: 11 }).guests).toBeDefined();
  });
  test('error for short firstName', () => {
    expect(validateBookingForm({ ...valid, firstName: 'A' }).firstName).toBeDefined();
  });
  test('error for invalid email', () => {
    expect(validateBookingForm({ ...valid, email: 'bad' }).email).toBeDefined();
  });
  test('no error for empty phone (optional)', () => {
    expect(validateBookingForm({ ...valid, phone: '' }).phone).toBeUndefined();
  });
  test('error for invalid phone', () => {
    expect(validateBookingForm({ ...valid, phone: 'abc' }).phone).toBeDefined();
  });
});

describe('isFormValid', () => {
  test('true when no errors', () => expect(isFormValid({})).toBe(true));
  test('false when errors exist', () => expect(isFormValid({ date: 'err' })).toBe(false));
});

/* ── 3. Reducer ─────────────────────────────── */
describe('timesReducer', () => {
  test('UPDATE_TIMES sets new times', () => {
    const times = ['17:00', '18:00'];
    expect(timesReducer([], { type: 'UPDATE_TIMES', payload: times })).toEqual(times);
  });
  test('unknown action returns current state', () => {
    expect(timesReducer(['17:00'], { type: 'NOOP' })).toEqual(['17:00']);
  });
});

/* ── 4. BookingForm ─────────────────────────── */
const renderForm = (onSubmit = jest.fn()) =>
  render(<BrowserRouter><BookingForm onSubmit={onSubmit} /></BrowserRouter>);

describe('BookingForm', () => {
  test('renders all key fields', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  test('submit button is present', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /reserve table/i })).toBeInTheDocument();
  });

  test('time is disabled before date selected', () => {
    renderForm();
    expect(screen.getByLabelText(/time/i)).toBeDisabled();
  });

  test('time enables after date selected', async () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: '2099-12-31' } });
    await waitFor(() => expect(screen.getByLabelText(/time/i)).not.toBeDisabled());
  });

  test('shows date error on empty submit', async () => {
    renderForm();
    fireEvent.click(screen.getByRole('button', { name: /reserve table/i }));
    await waitFor(() => {
      const alerts = screen.getAllByRole('alert');
      expect(alerts.length).toBeGreaterThan(0);
      expect(alerts[0]).toHaveTextContent(/please select a date/i);
    });
  });

  test('onSubmit not called when form invalid', async () => {
    const fn = jest.fn();
    renderForm(fn);
    fireEvent.click(screen.getByRole('button', { name: /reserve table/i }));
    await waitFor(() => expect(fn).not.toHaveBeenCalled());
  });

  test('onSubmit called with valid data', async () => {
    const fn = jest.fn();
    renderForm(fn);
    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: '2099-12-31' } });
    await waitFor(() => expect(screen.getByLabelText(/time/i)).not.toBeDisabled());
    const opts = screen.getByLabelText(/time/i).querySelectorAll('option');
    fireEvent.change(screen.getByLabelText(/time/i), { target: { value: opts[1].value } });
    fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: 'Maria' } });
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: 'Garcia' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'maria@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /reserve table/i }));
    await waitFor(() => expect(fn).toHaveBeenCalledTimes(1));
    expect(fn.mock.calls[0][0].firstName).toBe('Maria');
  });

  test('guests min/max attributes correct', () => {
    renderForm();
    const g = screen.getByLabelText(/number of guests/i);
    expect(g).toHaveAttribute('min', '1');
    expect(g).toHaveAttribute('max', '10');
  });

  test('date min is today', () => {
    renderForm();
    const today = new Date().toISOString().split('T')[0];
    expect(screen.getByLabelText(/date/i)).toHaveAttribute('min', today);
  });

  test('required fields have aria-required', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText(/first name/i)).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('aria-required', 'true');
  });
});

/* ── 5. App Routing ─────────────────────────── */
describe('App', () => {
  test('renders home page with hero heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Little Lemon/i, level: 1 })).toBeInTheDocument();
  });
});
