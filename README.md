# 🍋 Little Lemon — Table Reservation App

A fully responsive, accessible React application for the Little Lemon Mediterranean restaurant. Built to META Front-End Developer Capstone specifications.

## Tech Stack

- **React 18** with hooks (`useReducer`, `useState`, `useEffect`)
- **React Router v6** for client-side navigation
- **CSS** (Grid + Flexbox, no frameworks)
- **Jest + React Testing Library** for unit tests

## Project Structure

```
src/
├── App.js                  # BrowserRouter wrapper
├── Main.js                 # Route layout + useReducer state
├── index.css               # Design tokens + all styles
├── components/
│   ├── Header.js           # Sticky nav with mobile toggle
│   ├── Footer.js
│   ├── Hero.js
│   ├── Specials.js         # Dish cards
│   ├── Testimonials.js
│   ├── About.js
│   └── BookingForm.js      # Controlled form + validation
├── pages/
│   ├── Homepage.js
│   ├── BookingsPage.js     # Booking layout + sidebar
│   └── ConfirmedBooking.js # Post-submit confirmation
├── hooks/
│   └── timesReducer.js     # initializeTimes + timesReducer
├── utils/
│   └── api.js              # fetchAPI + submitAPI (simulated)
└── tests/
    ├── timesReducer.test.js
    ├── BookingForm.test.js
    └── api.test.js
```

## Getting Started

```bash
npm install
npm start        # Dev server on http://localhost:3000
npm test         # Run all tests
npm run build    # Production build
```

## Routes

| Path | Page |
|---|---|
| `/` | Homepage (Hero, Specials, Testimonials, About) |
| `/bookings` | Reservation form |
| `/confirmed` | Booking confirmation |

## Key Design Decisions

- **`useReducer`** in `Main.js` holds available times; dispatches `UPDATE_TIMES` on date change.
- **`fetchAPI`** uses a seeded pseudo-random function so results are deterministic per date but vary across dates.
- **Form validation** is dual-layer: HTML5 attributes (`required`, `min`, `max`) + JavaScript `validate()` function; submit button is disabled until all fields pass.
- **ARIA**: every input has an associated `<label>`, `aria-required`, `aria-invalid`, `aria-describedby` on error messages, and a `role="alert"` live region for screen readers.
- **Skip link** jumps keyboard users directly to `#main-content`.
- **Responsive**: CSS Grid collapses from 3-column → 1-column at 768px. Nav collapses to a hamburger toggle.
