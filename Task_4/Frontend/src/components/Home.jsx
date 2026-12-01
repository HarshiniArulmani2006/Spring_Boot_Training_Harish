
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home-container">

      <h1>Welcome to Ticket Booking System</h1>

      <p>
        Book your tickets easily and quickly.
        Explore events and manage your bookings
        through our simple ticket booking platform.
      </p>

      <button onClick={() => navigate("/booking")}>
        Book Now
      </button>

    </div>
  );
}

export default Home;
