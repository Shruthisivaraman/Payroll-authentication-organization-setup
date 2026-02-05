Payroll Management Application
Module 1 – Authentication & Organization Setup
Overview

The Payroll Management Application is a web-based system designed to securely manage payroll operations for organizations.
Module 1 is the foundation module of the application. It focuses on authentication, organization registration, secure login, and access control.

This module ensures that only authorized users can access organizational data and prepares the system for future payroll-related functionalities.

Purpose of Module 1

The key objectives of this module are:

To allow organizations to register in the system

To create a Super Admin account during registration

To provide secure login and logout functionality

To protect user credentials and organizational data

To establish a strong authentication base for future modules

Technologies Used
Frontend Technologies

React – Used to build interactive user interfaces

Vite – Provides fast development and build support

Tailwind CSS – Used for responsive and modern UI design

Axios – Handles communication between frontend and backend

React Router DOM – Manages routing and protected pages

Backend Technologies

Node.js – Server-side JavaScript runtime

Express.js – Framework for building RESTful APIs

MongoDB – NoSQL database for data storage

Mongoose – Object Data Modeling (ODM) for MongoDB

bcrypt – Used for password hashing

JWT (JSON Web Token) – Used for authentication and authorization

CORS – Ensures secure frontend–backend communication

Core Functionalities
Organization Registration

Registers an organization with basic details

Creates a Super Admin account during registration

Stores organization and user data in the database

Super Admin Authentication

Login using email and password

Generates a JWT token upon successful authentication

Stores the token in browser local storage

Password Security

Passwords are hashed using bcrypt

Plain-text passwords are never stored in the database

JWT Authorization

JWT token contains user ID, role, and organization ID

Token expiration time is set to 24 hours

Token is validated on every protected request

Protected Routes

Only authenticated users can access internal pages

Unauthorized users are redirected to the login page

Role-Based Access Control (RBAC)

Role structure is implemented for future scalability

Current role supported: Super Admin

Working Flow

User opens the application

Registers an organization with Super Admin details

Frontend validates the input data

Data is sent to the backend server

Backend hashes the password using bcrypt

Organization and user data are stored in MongoDB

JWT token is generated and returned

Token is stored in the browser

User is redirected to the dashboard

Protected routes allow access only with a valid token

Database Design
Organization Collection

Organization Name

Address

Created Date

User Collection

Name

Email

Hashed Password

Role

Organization ID

Created Date

Relationship:
One organization can have multiple users, and each user belongs to one organization.

API Endpoints

POST /api/auth/register-organization
Registers a new organization and Super Admin

POST /api/auth/login
Authenticates user and returns JWT token

POST /api/auth/logout
Logs out the authenticated user

Project Structure
project-root/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── App.jsx
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
├── README.md
└── package.json

Security Measures

bcrypt password hashing

JWT-based authentication

Token expiration handling

Protected frontend routes

Authentication and role middleware

Input validation

Future Enhancements

Payroll Admin and HR Admin roles

Employee management

Payroll processing

Payslip generation

Reports and analytics

Conclusion:

Module 1 provides a secure and scalable authentication system for the Payroll Management Application.
It ensures data protection, controlled access, and prepares the application for advanced payroll features in future modules.