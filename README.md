# CampusRent

Peer-to-peer academic resource rental platform for SRM University.

## Project Structure

This is a monorepo containing:
- `campus-rent-server` - Spring Boot backend (Java 17, Maven)
- `campus-rent-client` - React frontend (Vite, Tailwind CSS)

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Java 17
- Maven
- Node.js (v18+)

### Running the Application

1. **Start the database:**
   ```bash
   docker-compose up -d
   ```

2. **Run the server:**
   ```bash
   cd campus-rent-server
   mvn spring-boot:run
   ```
   Server will be available at: http://localhost:8080/api/health

3. **Run the client:**
   ```bash
   cd campus-rent-client
   npm install
   npm run dev
   ```
   Client will be available at: http://localhost:5173

## Services

### Backend (Spring Boot)
- **Port:** 8080
- **Context Path:** /api
- **Health Check:** http://localhost:8080/api/health

### Frontend (React)
- **Port:** 5173
- **Coming Soon landing page**

### Database (PostgreSQL)
- **Port:** 5432
- **Database:** campus_rent_db
- **User:** campus_rent
- **Password:** campus_rent

## Tech Stack

### Server
- Spring Boot 3.2.2
- Java 17
- Maven
- PostgreSQL
- Lombok
- Spring Data JPA
- Spring Validation

### Client
- React 18
- Vite
- Tailwind CSS

## Development

Refer to individual README files in each project directory for more details:
- [Server README](./campus-rent-server/README.md)
- [Client README](./campus-rent-client/README.md)
