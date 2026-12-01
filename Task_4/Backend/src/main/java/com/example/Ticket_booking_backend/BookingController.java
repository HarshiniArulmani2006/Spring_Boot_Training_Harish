
package com.example.Ticket_booking_backend;

import com.example.Ticket_booking_backend.Service.BookingService;
import com.example.Ticket_booking_backend.model.Booking;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // Add booking
    @PostMapping
    public Booking addBooking(
            @RequestBody Booking booking,
            Authentication authentication
    ) {

        String username = authentication.getName();

        return bookingService.addBooking(booking, username);
    }

    // Get logged-in user's bookings
    @GetMapping("/my")
    public List<Booking> getMyBookings(
            Authentication authentication
    ) {

        String username = authentication.getName();

        return bookingService.getMyBookings(username);
    }
}
