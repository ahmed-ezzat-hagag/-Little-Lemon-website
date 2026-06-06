import { validateBooking } from '../utils/validation';

describe('validateBooking', () => {
  it('returns errors for empty required fields', () => {
    const errors = validateBooking({ date: '', time: '', guests: 0 });

    expect(errors.date).toBe('Please select a date for your reservation.');
    expect(errors.time).toBe('Please choose a time slot.');
    expect(errors.guests).toBe('Guests must be between 1 and 10.');
  });

  it('returns no errors for valid booking details', () => {
    const errors = validateBooking({ date: '2026-07-15', time: '18:30', guests: 4 });

    expect(errors).toEqual({});
  });
});
