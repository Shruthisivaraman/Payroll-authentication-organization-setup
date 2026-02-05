# Payroll Management Application - Module 1

## 📋 Project Overview

A production-ready **Payroll Management Application** inspired by Zoho Payroll, built as an academic full-stack project. This implementation focuses on **Module 1: Authentication & Organization Setup**, providing a secure foundation for payroll operations.

This system enables organizations to:
- Manage secure user authentication
- Register organizations with Super Admin accounts
- Implement Role-Based Access Control (RBAC)
- Provide role-specific dashboards and access levels

---

## 🎯 Module 1 Scope

### Features Implemented
✅ **Secure User Authentication**
- Email & password-based login
- Passwords hashed with bcrypt
- JWT token-based session management
- Secure logout functionality

✅ **Organization Registration**
- Super Admin can register new organizations
- Organization details stored in MongoDB
- Users linked to organizations

✅ **Role-Based Access Control (RBAC)**
- Four user roles implemented:
  - **Super Admin**: Full system access, organization management
  - **Payroll Admin**: Payroll operations access (Module 2)
  - **HR Admin**: Employee payroll management (Module 2)
  - **Employee**: Payslip and tax access (Module 2)
- Protected frontend routes
- Backend role validation middleware

✅ **Professional UI**
- Clean, modern interface using Tailwind CSS
- Role-specific dashboards
- Responsive design
- Error handling and user feedback

---

## 🛠️ Technology Stack

### Frontend
- **React** 18.2.0 - UI Framework
- **Vite** 4.1.0 - Build tool & dev server
- **React Router DOM** 6.8.0 - Client-side routing
- **Tailwind CSS** 3.2.4 - Styling
- **JavaScript (ES6+)** - Language

### Backend
- **Node.js** - Runtime environment
- **Express.js** 4.18.2 - Web framework
- **MongoDB** - NoSQL Database
- **Mongoose** 7.0.0 - MongoDB ODM
- **JWT** 9.0.0 - Token-based auth
- **bcrypt** 5.1.0 - Password hashing
- **CORS** 2.8.5 - Cross-origin requests

### Database
- **MongoDB** (Local or Atlas)

---

## 📁 Project Structure

```
payroll-management-application/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx              # Login page
│   │   │   ├── RegisterOrganization.jsx # Org registration
│   │   │   ├── Dashboard.jsx          # Role-based dashboard
│   │   │   └── Unauthorized.jsx       # Access denied page
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx             # Navigation bar
│   │   │   └── ProtectedRoute.jsx     # Route protection
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx        # Auth state management
│   │   │
│   │   ├── services/
│   │   │   └── authService.js         # API calls
│   │   │
│   │   ├── App.jsx                    # Main app component
│   │   ├── main.jsx                   # Entry point
│   │   └── index.css                  # Global styles
│   │
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   └── .env
│
├── backend/
│   ├── models/
│   │   ├── User.js                    # User schema
│   │   └── Organization.js            # Organization schema
│   │
│   ├── routes/
│   │   └── authRoutes.js              # Auth endpoints
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js          # JWT verification
│   │   └── roleMiddleware.js          # Role validation
│   │
│   ├── controllers/
│   │   └── authController.js          # Auth logic
│   │
│   ├── config/
│   │   └── db.js                      # MongoDB connection
│   │
│   ├── server.js                      # Express server
│   ├── package.json
│   └── .env
│
└── README.md                          # This file
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

### Installation

#### Step 1: Clone/Download the Project
```bash
cd c:\Users\Home\Desktop\ibm-payroll
```

#### Step 2: Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env file with your settings
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key

# Start the backend server
npm run dev
```

Backend will run on `http://localhost:5000`

#### Step 3: Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables (if needed)
# Edit .env file

# Start the frontend development server
npm run dev
```

Frontend will run on `http://localhost:5173`

---

## 🔐 Authentication Flow

### Login Process
1. User enters email and password on Login page
2. Frontend sends POST request to `/api/auth/login`
3. Backend verifies credentials against database
4. Backend returns JWT token on success
5. Token stored in localStorage
6. User redirected to Dashboard

### Registration Process
1. Super Admin enters organization and account details
2. Frontend sends POST request to `/api/auth/register-organization`
3. Backend creates organization and Super Admin user
4. Password hashed with bcrypt
5. JWT token generated and returned
6. User logged in automatically

### Protected Routes
- ProtectedRoute component checks for valid token
- If token missing/invalid → redirects to Login
- If role not authorized → redirects to Unauthorized page

---

## 📊 API Endpoints

### Authentication Routes

#### POST `/api/auth/login`
**Public Route**
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response (Success):**
  ```json
  {
    "success": true,
    "message": "Login successful",
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "User Name",
      "email": "user@example.com",
      "role": "Super Admin"
    }
  }
  ```
- **Response (Error):**
  ```json
  {
    "success": false,
    "message": "Invalid email or password"
  }
  ```

#### POST `/api/auth/register-organization`
**Public Route**
- **Request Body:**
  ```json
  {
    "organizationName": "ABC Corporation",
    "address": "123 Business St, City",
    "superAdminName": "John Doe",
    "superAdminEmail": "admin@company.com",
    "superAdminPassword": "securepassword123"
  }
  ```
- **Response (Success):**
  ```json
  {
    "success": true,
    "message": "Organization and Super Admin created successfully",
    "token": "jwt_token_here",
    "organization": {
      "id": "org_id",    {
      "success": true,
      "message": "Logout successful"
    }
      "organizationName": "ABC Corporation",
      "address": "123 Business St, City"
    },
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "admin@company.com",
      "role": "Super Admin"
    }
  }
  ```

#### POST `/api/auth/logout`
**Protected Route (Requires JWT)**
- **Headers:**
  ```
  Authorization: Bearer <jwt_token>
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Logout successful"
  }
  ```

---

## 🔒 Security Features

✅ **Password Security**
- Passwords hashed with bcrypt (salt rounds: 10)
- Plain passwords never stored in database

✅ **JWT Authentication**
- 24-hour token expiration
- Signature verification on every request
- Secret key in environment variables

✅ **CORS Protection**
- Frontend and backend domains configured
- Cross-origin requests validated

✅ **Input Validation**
- Email format validation
- Required field validation
- Password minimum length (6 characters)

✅ **Error Handling**
- Comprehensive error messages
- No sensitive data in error responses
- Proper HTTP status codes

---

## 📦 Database Schemas

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: Enum ['Super Admin', 'Payroll Admin', 'HR Admin', 'Employee'],
  organizationId: ObjectId (ref: Organization),
  createdAt: Date
}
```

### Organization Collection
```javascript
{
  _id: ObjectId,
  organizationName: String (required),
  address: String (required),
  createdBy: ObjectId (ref: User),
  createdAt: Date
}
```

---

## 🧪 How to Create Test Users

### Using the Registration Form:
1. Navigate to `http://localhost:5173/register`
2. Fill in organization details and Super Admin credentials
3. Click "Register Organization"
4. You'll be automatically logged in as Super Admin

### Example Data:
**Super Admin Registration:**
- Organization Name: `ABC Company`
- Address: `123 Business St, City`
- Super Admin Name: `John Doe`
- Super Admin Email: `admin@company.com`
- Password: `password123`

**Note:** Module 1 supports organization registration and login. User creation for Payroll Admin, HR Admin, and Employee roles will be added in Module 2.

---

## ⚙️ Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/payroll_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📝 Frontend Components Explained

### AuthContext (State Management)
- Manages user authentication state
- Stores token and user information
- Provides login/logout methods
- Persists auth data to localStorage

### ProtectedRoute
- Wraps routes requiring authentication
- Checks for valid token
- Validates user role if specified
- Redirects unauthorized users

### Navbar
- Displays logged-in user info
- Shows user role badge
- Logout button

### Dashboard
- Role-specific welcome message
- Displays user profile information
- Shows module status
- Lists available features per role

---

## 🔄 Backend Middleware

### authMiddleware
- Validates JWT token from Authorization header
- Extracts user info from token
- Attaches user data to request object
- Returns 401 if token invalid/missing

### roleMiddleware
- Validates user role against allowed roles
- Returns 403 if insufficient permissions
- Used to protect specific endpoints

---

## 📱 Running the Application

### Full Stack Startup

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
# App running on http://localhost:5173
```

### Production Build

**Backend:** Always runs as Node.js server

**Frontend:**
```bash
cd frontend
npm run build
# Creates optimized build in dist/
npm run preview
# Preview production build locally
```

---

## 🐛 Troubleshooting

### Issue: MongoDB Connection Error
- **Solution:** Ensure MongoDB is running locally or update MONGO_URI in .env with correct connection string

### Issue: CORS Error in Console
- **Solution:** Check CLIENT_URL in backend .env matches frontend URL (default: http://localhost:5173)

### Issue: "Token expired" after login
- **Solution:** Clear localStorage and login again. Token expires after 24 hours.

### Issue: Frontend can't reach backend
- **Solution:** Verify backend is running on port 5000 and VITE_API_URL is correct

---

## 📚 Module 1 Completion Status

✅ **Module 1: Authentication & Organization Setup**
- Secure user authentication (login/logout)
- Organization registration
- Role-Based Access Control
- JWT token management
- Password hashing with bcrypt
- Protected routes
- Professional UI with Tailwind CSS
- Comprehensive error handling

---



## 📄 License

MIT License - Free to use for academic and commercial purposes

---

## 👨‍💼 Author

Developed as an academic full-stack project

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review console logs and network tab
3. Verify all environment variables are set correctly
4. Ensure MongoDB is running

---

## ✨ Key Highlights

🎯 **Complete Implementation**: All Module 1 features fully implemented and working

📦 **Production-Ready**: Clean code, error handling, security best practices

🎨 **Professional UI**: Modern design with responsive layout

🔐 **Security**: JWT + bcrypt, CORS, input validation

📊 **Database**: Proper schema design with relationships

🚀 **Easy Setup**: Clear instructions and sample data

---

**Last Updated:** January 2026
*
