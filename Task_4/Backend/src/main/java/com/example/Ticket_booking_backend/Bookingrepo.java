
package com.example.Ticket_booking_backend;

import com.example.Ticket_booking_backend.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface Bookingrepo extends JpaRepository<Booking, Long> {

    List<Booking> findByUsername(String username);
}
