
package com.example.Ticket_booking_backend;

import com.example.Ticket_booking_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface Userrepo extends JpaRepository<User, String> {

    User findByName(String name);
}
