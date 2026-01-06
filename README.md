
# Security Implementation - NestJS Server

A robust, modular server-side application built with [NestJS](https://nestjs.com/), featuring well-structured authentication and authorization using JWT and Passport strategies.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Authentication & Authorization](#authentication--authorization)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

This project is a starter NestJS server application designed for user profile management. It demonstrates best practices in modular design, error handling, and secure authentication/authorization.

---

## Features

- Modular architecture (profiles, users, auth)
- JWT-based authentication
- Passport.js local strategy integration
- Custom guards for route protection
- Centralized exception filtering
- DTOs for data validation
- Ready for production deployment

---

## Project Structure

```
src/
  app.controller.ts
  app.module.ts
  app.service.ts
  main.ts
  auth/
    auth.controller.ts
    auth.module.ts
    auth.service.ts
    passport-auth.controller.ts
    guards/
      AuthGuard.ts
      PassportLocalGuard.ts
    strategies/
      Local.strategy.ts
    configs/
      jwt-secret.ts
    exceptionFilter/
      HttpExceptionFilter.ts
  profiles/
    profiles.controller.ts
    profiles.service.ts
    dto/
      CreateProfileDTO.ts
  users/
    user.ts
    users.module.ts
    users.service.ts
test/
  app.e2e-spec.ts
```

---

## Authentication & Authorization

- **Local Strategy**: Handles username/password login using Passport.js.
- **JWT Strategy**: Issues and verifies JWT tokens for stateless authentication.
- **Guards**: 
  - `PassportLocalGuard` for login endpoints.
  - `AuthGuard` for protecting routes, extracting and validating JWT from headers.
- **Exception Filter**: Custom filter for consistent error responses.

---

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm

### Installation

```bash
npm install
```

---

## Running the Application

```bash
# Development
npm run start

# Watch mode
npm run start:dev

# Production
npm run start:prod
```

---

## Testing

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```

---

## Environment Variables

Create a `.env` file in the root directory and set:

```
JWT_SECRET_KEY=your_jwt_secret
PORT=3000
```

---

## API Endpoints

- **Auth**
  - `POST /auth/login` – User login (returns JWT)
  - `POST /auth/register` – User registration (if implemented)
- **Profiles**
  - `GET /profiles` – List profiles (protected)
  - `POST /profiles` – Create profile (protected)
- **Users**
  - `GET /users/:username` – Get user by username (protected)

> All protected routes require a valid JWT in the `Authorization: Bearer <token>` header.

---

## Contributing

Contributions are welcome! Please fork the repo and submit a pull request.

---

## License

This project is [MIT licensed](LICENSE).
