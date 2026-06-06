import BookingForm from '../components/BookingForm';

function Booking() {
  return (
    <section className="booking-page">
      <div className="page-heading">
        <h1>Book your table</h1>
        <p>Fill in the form with your preferred date, time, and guest count.</p>
      </div>
      <BookingForm />
    </section>
  );
}

export default Booking;
