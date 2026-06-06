import { useLocation, useNavigate } from 'react-router-dom';

function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state;

  if (!booking) {
    return (
      <section className="confirmation-page">
        <h1>Booking not found</h1>
        <p>It looks like you landed here without completing a reservation.</p>
        <button type="button" className="primary-button" onClick={() => navigate('/booking')}>
          Go to booking page
        </button>
      </section>
    );
  }

  return (
    <section className="confirmation-page">
      <h1>Reservation confirmed</h1>
      <p>Your table is reserved for:</p>
      <ul className="confirmation-details">
        <li>
          <strong>Date:</strong> {booking.date}
        </li>
        <li>
          <strong>Time:</strong> {booking.time}
        </li>
        <li>
          <strong>Guests:</strong> {booking.guests}
        </li>
        {booking.occasion && (
          <li>
            <strong>Occasion:</strong> {booking.occasion}
          </li>
        )}
      </ul>
      <p>We look forward to serving you at Little Lemon.</p>
      <button type="button" className="primary-button" onClick={() => navigate('/')}>Back to home</button>
    </section>
  );
}

export default Confirmation;
