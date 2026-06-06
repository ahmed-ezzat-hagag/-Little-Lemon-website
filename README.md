# Little Lemon Booking App

A responsive restaurant booking website built with React, React Router, and modern accessible UI patterns.

## Project structure

- `src/`
  - `components/` - shared UI components such as `Header`, `Footer`, `BookingForm`, and layout.
  - `pages/` - page-level views: `Home`, `Booking`, and `Confirmation`.
  - `data/` - booking state reducer and time initialization logic.
  - `utils/` - simple API simulation and validation helpers.
  - `tests/` - Jest + React Testing Library unit tests.
- `App.jsx` - application routing and root layout.
- `main.jsx` - React entry point.
- `vite.config.js` - Vite configuration.
- `jest.config.js` - Jest setup.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Build the app for production:

   ```bash
   npm run build
   ```

4. Run tests:

   ```bash
   npm test
   ```

## Features

- Responsive mobile-first layout
- Booking form with validation and focused error messaging
- Dynamic available time updates when the user selects a date
- Accessible labels, ARIA attributes, and keyboard-friendly navigation
- Confirmation page after simulated booking submission

## Notes

- The form simulates an API call using a short timeout.
- Booking data is passed to the confirmation page through React Router location state.
