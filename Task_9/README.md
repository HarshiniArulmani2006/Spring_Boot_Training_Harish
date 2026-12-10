# Spring Boot Student CRUD - EC2 Ready

A small Spring Boot application with a browser frontend and REST API.

## Technology
- Java 21
- Spring Boot 3.5.4
- Spring Web
- ArrayList (in-memory storage)
- HTML, CSS and JavaScript

No JPA, database, Lombok, React, or command-line UI is used.

## Open in IntelliJ IDEA
1. Extract this ZIP file.
2. Open IntelliJ IDEA.
3. Choose **File -> Open** and select the extracted `SpringBoot-EC2-CRUD` folder.
4. If prompted, choose **Load Maven Project**.
5. Set the Project SDK to Java 21.
6. Wait for Maven dependencies to finish downloading.
7. Open `SpringbootEc2CrudApplication.java`.
8. Click the green Run icon beside the `main` method.

Open `http://localhost:8080` in your browser.

## Build with Maven Wrapper
The wrapper downloads and uses the project's pinned Maven version, so a separate Maven installation is not required. Java 21 is still required.

On Windows, run `mvnw.cmd clean verify` from this folder. On macOS or Linux, run `./mvnw clean verify`.

## REST API
| Method | URL | Purpose |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

Example JSON for POST or PUT:
```json
{
  "name": "Kumar",
  "email": "kumar@example.com",
  "course": "Spring Boot"
}
```

## Create the deployable JAR in IntelliJ (no terminal)
1. Open the **Maven** tool window on the right.
2. Expand **Lifecycle**.
3. Double-click **package**.
4. After BUILD SUCCESS, open the project's `target` folder.
5. The deployable file is `springboot-ec2-crud-0.0.1-SNAPSHOT.jar`.

## EC2 deployment overview
1. Launch an EC2 instance with an operating system such as Ubuntu.
2. Install Java 21 on the instance.
3. Upload the JAR to the instance using the EC2 browser-based connection/file transfer method available to your setup, or another secure file-transfer method.
4. Run the JAR on the instance with Java.
5. In the EC2 security group, add an inbound TCP rule for port `8080`, preferably with your own public IP as the source.
6. Open `http://YOUR-EC2-PUBLIC-IP:8080` in your browser.

Do not expose SSH (port 22) to everyone. Restrict it to your own IP.

## Important storage note
This project intentionally stores data in an `ArrayList`. Records are held only in application memory:
- They disappear when the application restarts.
- They are not shared between multiple application instances.
- This is suitable for a simple learning/demo deployment, not production data.

For a real production application, use a database and add authentication, validation, and HTTPS.
