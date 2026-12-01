
package com.example.Ticket_booking_backend.Service;

import com.example.Ticket_booking_backend.Bookingrepo;
import com.example.Ticket_booking_backend.model.Booking;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    @Autowired
    private Bookingrepo bookingrepo;

    // Create booking
    public Booking addBooking(Booking booking, String username) {

        booking.setUsername(username);

        return bookingrepo.save(booking);
    }

    // Get bookings of logged-in user
    public List<Booking> getMyBookings(String username) {

        return bookingrepo.findByUsername(username);
    }
}
