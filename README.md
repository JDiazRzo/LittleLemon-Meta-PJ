# 🍋 Little Lemon — Table Booking Web App

A React web application for the **Little Lemon** Mediterranean restaurant in Chicago.
Built as the **Meta Front-End Developer Capstone Project**.

---

## Features

- ✅ Table Booking Form with full validation and accessible markup
- ✅ Dynamic time slots via `fetchAPI`
- ✅ Booking Confirmation Page with all details
- ✅ Responsive design (mobile-first)
- ✅ Accessibility: ARIA labels, roles, skip link, focus management
- ✅ 20+ Unit Tests (API, validation, reducer, form behaviour)
- ✅ React Router (Home, Booking, Confirmation pages)
- ✅ `useReducer` for managing available time slots

---

## Getting Started

### Prerequisites
- Node.js v16+
- npm v8+

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/little-lemon.git
cd little-lemon
npm install
npm start
```

App runs at **http://localhost:3000**

### Production Build

```bash
npm run build
```

---

## Running Tests

```bash
npm test -- --watchAll=false
```

---

## Project Structure

```
src/
├── components/
│   ├── BookingForm.js   # Core booking form
│   ├── Header.js        # Responsive header & nav
│   └── Footer.js        # Footer
├── pages/
│   ├── HomePage.js      # Hero, Specials, Testimonials, About
│   ├── BookingPage.js   # Booking page with useReducer
│   └── ConfirmationPage.js
├── utils/
│   ├── api.js           # fetchAPI & submitAPI
│   └── validation.js    # Form validation helpers
├── App.js               # Root + React Router
└── App.test.js          # All unit tests
```

---

## Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#F4CE14` | Lemon Yellow |
| `--color-secondary` | `#495E57` | Sage Green |
| `--color-highlight` | `#EE9972` | Salmon |
| `--font-display` | Markazi Text | Headings |
| `--font-body` | Karla | Body |

---

## License

Educational project — Meta Front-End Developer Professional Certificate, Coursera.
