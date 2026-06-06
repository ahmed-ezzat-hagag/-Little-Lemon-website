import { useReducer, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingReducer, initializeBookingState } from '../data/bookingReducer';
import { validateBooking } from '../utils/validation';
import { submitBooking } from '../utils/api';

function BookingForm() {
  const [state, dispatch] = useReducer(bookingReducer, undefined, initializeBookingState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleDateChange = (event) => {
    dispatch({ type: 'SET_DATE', payload: event.target.value });
  };

  const handleTimeChange = (event) => {
    dispatch({ type: 'SET_TIME', payload: event.target.value });
  };

  const handleGuestsChange = (event) => {
    dispatch({ type: 'SET_GUESTS', payload: Number(event.target.value) });
  };

  const handleOccasionChange = (event) => {
    dispatch({ type: 'SET_OCCASION', payload: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateBooking(state);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await submitBooking(state);
      navigate('/confirmation', { state });
    } catch (error) {
      setErrors({ form: 'Unable to submit booking. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <h2>Reserve your table</h2>
      {errors.form && <div className="form-error" role="alert">{errors.form}</div>}

      <label htmlFor="date">Date<span className="required">*</span></label>
      <input
        type="date"
        id="date"
        name="date"
        value={state.date}
        onChange={handleDateChange}
        aria-required="true"
        aria-invalid={Boolean(errors.date)}
      />
      {errors.date && <span className="field-error">{errors.date}</span>}

      <label htmlFor="time">Time<span className="required">*</span></label>
      <select
        id="time"
        name="time"
        value={state.time}
        onChange={handleTimeChange}
        aria-required="true"
        aria-invalid={Boolean(errors.time)}
      >
        <option value="">Select a time</option>
        {state.availableTimes.map((timeOption) => (
          <option key={timeOption} value={timeOption}>
            {timeOption}
          </option>
        ))}
      </select>
      {errors.time && <span className="field-error">{errors.time}</span>}

      <label htmlFor="guests">Number of guests<span className="required">*</span></label>
      <input
        type="number"
        id="guests"
        name="guests"
        min="1"
        max="10"
        value={state.guests}
        onChange={handleGuestsChange}
        aria-required="true"
        aria-invalid={Boolean(errors.guests)}
      />
      {errors.guests && <span className="field-error">{errors.guests}</span>}

      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" name="occasion" value={state.occasion} onChange={handleOccasionChange}>
        <option value="">No preference</option>
        <option value="birthday">Birthday</option>
        <option value="anniversary">Anniversary</option>
        <option value="business">Business meal</option>
      </select>

      <button type="submit" disabled={isSubmitting} className="submit-button">
        {isSubmitting ? 'Booking...' : 'Confirm booking'}
      </button>
    </form>
  );
}

export default BookingForm;
