
package com.example.Ticket_booking_backend.Service;

import com.example.Ticket_booking_backend.Userrepo;
import com.example.Ticket_booking_backend.model.User;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private Userrepo userrepo;

    @Autowired
    private jwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Register user
    public String addUser(User user) {

        if (userrepo.existsById(user.getName())) {
            throw new IllegalArgumentException("Username already exists");
        }

        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        userrepo.save(user);

        return "Registration successful";
    }

    // Login user and generate JWT
    public String verifyUser(User user) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                user.getName(),
                                user.getPassword()
                        )
                );

        if (authentication.isAuthenticated()) {

            return jwtService.getToken(user.getName());
        }

        throw new RuntimeException("Authentication failed");
    }
}
