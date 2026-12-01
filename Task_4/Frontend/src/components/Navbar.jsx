
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">TicketBook</h2>

      <div className="nav-links">

        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/booking">Booking</NavLink>
        <NavLink to="/contact">Contact</NavLink>

      </div>

    </nav>
  );
}

export default Navbar;
