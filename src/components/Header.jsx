import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <div className="brand-wrapper">
        <div className="logo">Little Lemon</div>
        <p className="tagline">Chicago • Fine dining for family and friends</p>
      </div>
      <nav aria-label="Primary navigation">
        <ul className="site-nav">
          <li>
            <NavLink end to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/booking" className={({ isActive }) => (isActive ? 'active' : '')}>
              Booking
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
