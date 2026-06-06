import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home-page">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Welcome to Little Lemon</p>
          <h1 className="hero-title">Fresh, friendly dining in the heart of Chicago.</h1>
          <p className="hero-copy">
            Reserve your table at Little Lemon and enjoy hand-crafted seasonal dishes in a warm,
            modern setting. Use the booking page to pick a date and time that works for you.
          </p>
          <Link to="/booking" className="primary-button">
            Book a table
          </Link>
        </div>
      </div>

      <section className="info-grid" aria-label="Restaurant highlights">
        <article className="card">
          <h2>Seasonal menu</h2>
          <p>Chef-inspired ingredients carefully sourced to create memorable plates.</p>
        </article>
        <article className="card">
          <h2>Cozy atmosphere</h2>
          <p>Comfortable seating and a welcoming space ideal for families and friends.</p>
        </article>
        <article className="card">
          <h2>Effortless booking</h2>
          <p>Choose your date, time, and party size with accessible navigation.</p>
        </article>
      </section>
    </section>
  );
}

export default Home;
