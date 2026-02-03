# Campus Rent Server

Spring Boot backend service for Campus Rent application.

## Tech Stack
- Spring Boot 3.2.2
- Java 17
- Maven
- PostgreSQL
- Lombok

## Running the Server

### Prerequisites
- Java 17
- Maven
- Docker (for PostgreSQL)

### Steps
1. Start the database:
   ```bash
   docker-compose up -d postgres
   ```

2. Run the application:
   ```bash
   cd campus-rent-server
   mvn spring-boot:run
   ```

3. Access health check endpoint:
   ```
   http://localhost:8080/api/health
   ```

## Building
```bash
mvn clean install
```
