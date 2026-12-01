
import { useState } from "react";

function Booking() {

  const [booking, setBooking] = useState({
    eventId: "",
    numberOfTickets: 1
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {

    e.preventDefault();

    if (!booking.eventId || Number(booking.numberOfTickets) < 1) {
      setMessage("Please enter valid booking details");
      return;
    }

    setMessage("Booking form submitted successfully!");

    console.log(booking);
  }

  return (
    <div className="form-container">

      <h1>Ticket Booking</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="eventId"
          placeholder="Enter Event ID"
          value={booking.eventId}
          onChange={handleChange}
          min="1"
        />

        <input
          type="number"
          name="numberOfTickets"
          placeholder="Number of Tickets"
          value={booking.numberOfTickets}
          onChange={handleChange}
          min="1"
        />

        <button type="submit">
          Book Now
        </button>

      </form>

      {message && <p className="message">{message}</p>}

    </div>
  );
}

export default Booking;
