# Atos Library Management System

A professional full-stack library management system built with an **Angular** frontend and a **.NET Core Web API** backend. This project is designed to showcase clean architecture, secure authentication, real-time notifications, and complete library workflows including book management, borrowing, and returns.

## Project Summary

This project demonstrates a production-style, enterprise-ready application for managing library operations. It combines a responsive Angular single-page application with a layered ASP.NET Core backend to deliver secure and maintainable functionality.

## Core Capabilities

- User registration, login, and role-based access control
- Book catalog browsing, search, and pagination
- Member profile management and borrowing history
- Borrow and return workflows with status updates
- Real-time notifications using SignalR
- Clean separation of concerns between frontend and backend layers

## Technology Stack

- Frontend: Angular
- Backend: ASP.NET Core Web API
- ORM: Entity Framework Core
- Database: SQL Server
- Real-time: SignalR
- Authentication: ASP.NET Core Identity + JWT

## Architecture Overview

The backend follows Clean Architecture principles to keep business logic isolated from data access and presentation concerns.

- `Library.Domain` � core entities and domain models
- `Library.Application` � business services, interfaces, DTOs, and application logic
- `Library.Infrastructure` � EF Core `DbContext`, repository implementations, and migrations
- `Library.Presentation` � Web API controllers, configuration, and startup

### Design Patterns

- Repository pattern for data access abstraction
- DTOs for secure and consistent API contracts
- Dependency injection for service orchestration
- SignalR for real-time client notifications

## Features

### Authentication & Authorization
- Secure member registration and login
- Role-based access control for `Admin` and `User`
- JWT bearer authentication for stateless API calls
- Domain-driven admin assignment for `@atos.net` accounts

### Book Management
- Add, update, delete, and retrieve books
- Search and filter book listings
- View detailed book information

### Borrowing & Returning
- Create borrow records and enforce book availability
- Return tracking with loan status updates
- Member-specific borrow history
- Admin review and return management

### Real-Time Notifications
- Instant updates when books are borrowed or returned
- Notifications broadcast to connected clients via SignalR
- Support for administrative and user-facing alerts

## API Overview

### Auth Endpoints
- `POST /auth/register` � Register a new member account
- `POST /auth/login` � Authenticate and obtain a JWT

### Books Endpoints
- `GET /Books` � Retrieve book listings
- `GET /Books/{id}` � Get a single book detail
- `POST /Books` � Create a new book (Admin only)
- `PUT /Books/{id}` � Update an existing book (Admin only)
- `DELETE /Books/{id}` � Remove a book (Admin only)

### Borrowing Endpoints
- `GET /BorrowReturn/my-borrows` � Get authenticated member loan records
- `GET /BorrowReturn/All` � Get all borrow records (Admin only)
- `POST /Borrow` � Create a borrow record
- `PUT /Return` � Return a borrowed book
- `PUT /BorrowReturn/Return/{recordId}` � Admin process return

## Frontend (Angular)

The Angular application provides a modern, responsive interface for members and administrators.

- Uses Angular CLI project structure
- Includes components, services, routing, and reactive forms
- Connects securely to backend APIs
- Supports login, registration, book browsing, and borrow workflows
- Displays real-time updates using SignalR

## Setup Instructions

### Backend

1. Open the solution in Visual Studio.
2. Restore NuGet packages.
3. Update the SQL Server connection string in `Backend/Library.Presentation/appsettings.json`.
4. Run EF Core migrations:
   ```bash
   cd Backend/Library.Presentation
   dotnet ef database update
   ```
5. Start the backend API:
   ```bash
   dotnet run
   ```

### Frontend

1. Open a terminal in the `Frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Angular application:
   ```bash
   ng serve --open
   ```
4. Visit `http://localhost:4200` in your browser.
