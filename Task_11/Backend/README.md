# AgriGoods Backend

## Requirements

- Java 21
- MySQL

Create a MySQL database named `agrigoods`, then configure the connection and JWT signing key through environment variables. Do not commit credentials or the JWT key.

In PowerShell, set the values before starting the application:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/agrigoods"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "<your-mysql-password>"
$env:JWT_SECRET = "<a-random-secret-at-least-32-bytes-long>"
```

Start the backend from this directory:

```powershell
.\mvnw.cmd spring-boot:run
```

`DB_URL` defaults to `jdbc:mysql://localhost:3306/agrigoods`; the username, password, and JWT secret must be supplied.
