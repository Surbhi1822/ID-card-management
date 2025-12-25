# ID Card Management System

A full-stack ID Card Management System designed to handle employee-submitted ID card requests, administrative approval workflows, and secure printing integration.

This project focuses on **real backend engineering practices**, clean architecture, and role-based access control, rather than just UI features.

---

## Overview

The system supports two roles:

- **Admin**
- **Employee**

Employees submit ID card requests.
Admins review, approve, or reject requests.
Approved requests can be printed securely.

The project is built to be production-ready, with authentication, authorization, and strict data ownership rules enforced on the backend.

---

## Tech Stack

### Backend

- Node.js
- Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- bcrypt (password hashing)

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios

---

## Core Features

### Authentication & Authorization

- JWT-based authentication
- Role-based access control (ADMIN / EMPLOYEE)
- Protected routes on both frontend and backend
- Zero trust: all permissions enforced server-side

---

### Employee Capabilities

- Login securely
- Create ID card requests
- View only their own requests
- Filter requests by status (Pending / Approved / Rejected)
- Print only **approved** requests

---

### Admin Capabilities

- Login securely
- View all ID card requests
- Filter requests by status
- Approve or reject requests
- Create new employee accounts

---

### Printing Architecture

- Backend generates ZPL (Zebra Programming Language) for ID card printing
- Designed for direct printer integration (TCP/IP)
- Printing is restricted to:
  - Approved requests
  - Request owner (employee)
- Printer preview / PDF support planned for demo and QA environments

---

## Backend Architecture

The backend follows a layered architecture:

### Key Principles

- Controllers handle HTTP concerns only
- Services contain business logic
- Prisma manages schema and queries
- No frontend trust for role or ownership checks

---

## Database Design

Key entities:

- User (Admin / Employee)
- IDCardRequest

Relationships:

- One employee → many ID card requests
- Strict ownership enforced at query level

Migrations are managed using Prisma Migrate.

---

## Security Highlights

- Passwords hashed using bcrypt
- JWT tokens validated on every protected request
- Role middleware prevents unauthorized access
- Employees cannot access admin endpoints
- Employees cannot print unapproved or чужие requests

---

## What This Project Demonstrates

- Real-world backend authorization patterns
- Clean separation of concerns
- Safe handling of sensitive operations (printing)
- Debugging and contract alignment between frontend and backend
- Scalable foundation for future features

---

## Future Enhancements

- PDF preview for ID cards (without printer dependency)
- Print history and audit logs
- Printer retry / queue handling
- Dockerized deployment
- Admin dashboard analytics

---

## How to Run (High Level)

1. Set up PostgreSQL and configure `.env`
2. Run Prisma migrations
3. Start backend server
4. Start frontend with Vite
5. Login as Admin or Employee and use the system

---

## Author Notes

This project was built with a focus on correctness, security, and backend reliability rather than UI shortcuts.  
It reflects real engineering workflows used in production systems.
