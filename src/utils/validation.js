export function validateBooking({ date, time, guests }) {
  const errors = {};

  if (!date) {
    errors.date = 'Please select a date for your reservation.';
  }

  if (!time) {
    errors.time = 'Please choose a time slot.';
  }

  if (!guests || guests < 1 || guests > 10) {
    errors.guests = 'Guests must be between 1 and 10.';
  }

  return errors;
}
