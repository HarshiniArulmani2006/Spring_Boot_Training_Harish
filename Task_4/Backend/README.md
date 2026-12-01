# Ticket Booking Backend

Spring Boot backend for ticket booking, using MySQL and JWT authentication.

## Configuration

Set these environment variables before starting the application:

- `DB_USERNAME`: MySQL username
- `DB_PASSWORD`: MySQL password
- `JWT_SECRET`: Base64-encoded secret containing at least 32 bytes

The database URL defaults to `jdbc:mysql://localhost:3306/ticketbooking`.

Run the application with `.\mvnw.cmd spring-boot:run` on Windows or
`./mvnw spring-boot:run` on macOS/Linux.
