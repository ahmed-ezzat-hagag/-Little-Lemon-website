import { bookingReducer, initializeBookingState } from '../data/bookingReducer';

describe('bookingReducer', () => {
  it('initializes with default state', () => {
    const state = initializeBookingState();
    expect(state.date).toBe('');
    expect(state.guests).toBe(1);
    expect(Array.isArray(state.availableTimes)).toBe(true);
  });

  it('updates date and available times when SET_DATE is dispatched', () => {
    const initialState = initializeBookingState();
    const newState = bookingReducer(initialState, { type: 'SET_DATE', payload: '2026-07-10' });

    expect(newState.date).toBe('2026-07-10');
    expect(newState.time).toBe('');
    expect(newState.availableTimes.length).toBeGreaterThan(0);
  });

  it('sets time and does not reset guest count', () => {
    const initialState = initializeBookingState();
    const newState = bookingReducer(initialState, { type: 'SET_TIME', payload: '18:00' });

    expect(newState.time).toBe('18:00');
    expect(newState.guests).toBe(1);
  });
});
