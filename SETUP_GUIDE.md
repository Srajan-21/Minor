# Backend-Frontend Integration Setup Guide

This guide explains how the backend and frontend are connected using CORS and Axios.

## ✅ What's Been Set Up

### Backend Improvements

1. **Enhanced CORS Configuration** (`backend/src/app.js`)
   - Configurable origins via environment variables
   - Supports multiple origins (comma-separated)
   - Proper handling of credentials and headers
   - Development-friendly defaults (localhost:5173, localhost:3000)
   - Detailed error logging in development mode

2. **Backend Environment Variables**
   ```env
   PORT=8000
   FRONTEND_URL=http://localhost:5173  # Can be comma-separated for multiple origins
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

### Frontend Improvements

1. **Axios Installation & Configuration** (`frontend/src/utils/api.js`)
   - Axios installed via npm
   - Centralized API instance with default configuration
   - Automatic token injection in request headers
   - Automatic 401 error handling (logout on token expiry)
   - Request/response interceptors for better error handling

2. **Authentication Context** (`frontend/src/contexts/AuthContext.jsx`)
   - Centralized authentication state management
   - Token and user persistence (localStorage/sessionStorage)
   - Auth methods: signup, login, verifyOtp, logout
   - Loading states and error handling

3. **Updated Components**
   - **Login.jsx**: Fully integrated with backend API
   - **Signup.jsx**: Fully integrated with backend API
   - **VerifyOtp.jsx**: New OTP verification component with 6-digit input
   - **Navbar.jsx**: Shows user info and logout when authenticated

4. **Vite Proxy Configuration** (`frontend/vite.config.js`)
   - Development proxy for API calls
   - Routes `/api/*` to `http://localhost:8000`
   - Eliminates CORS issues in development

5. **Frontend Environment Variables** (optional)
   ```env
   VITE_API_URL=http://localhost:8000/api  # Only needed if not using proxy
   ```

## 🚀 How to Use

### Development Setup

1. **Backend**:
   ```bash
   cd backend
   npm install
   # Create .env file with your configuration
   npm run dev
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install  # Axios should already be installed
   npm run dev
   ```

The frontend will run on `http://localhost:5173` and automatically proxy API calls to `http://localhost:8000`.

### API Usage in Components

```javascript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  // Use auth methods
  const handleLogin = async () => {
    try {
      await login({ email, password, type: 'user' });
      // Redirect to OTP verification
    } catch (error) {
      // Handle error
    }
  };
}
```

### Making Custom API Calls

```javascript
import api from '../utils/api';

// GET request
const response = await api.get('/your-endpoint');

// POST request
const response = await api.post('/your-endpoint', data);

// The token is automatically added to headers
```

## 🔒 Security Features

1. **Token Management**: Tokens stored in localStorage with automatic cleanup on logout
2. **Auto Logout**: Automatic logout and redirect on 401 errors
3. **CORS Protection**: Backend only accepts requests from allowed origins
4. **Credential Handling**: Proper credential configuration for cookies if needed

## 📝 API Endpoints

All endpoints are prefixed with `/api/auth`:

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-otp` - OTP verification
- `POST /api/auth/logout` - User logout

## 🔧 Troubleshooting

### CORS Errors
- Check that `FRONTEND_URL` in backend `.env` matches your frontend URL
- Ensure the backend is running on the correct port
- Check browser console for specific CORS error messages

### Authentication Issues
- Verify JWT_SECRET is set in backend `.env`
- Check that tokens are being stored correctly (localStorage/sessionStorage)
- Verify API base URL is correct

### Network Errors
- Ensure both backend and frontend servers are running
- Check that ports don't conflict (8000 for backend, 5173 for frontend)
- Verify proxy configuration in `vite.config.js` if using Vite dev server

## 📦 Key Dependencies

**Backend:**
- `cors`: ^2.8.5
- `express`: ^5.1.0

**Frontend:**
- `axios`: Latest (installed via npm)
- `react`: ^19.1.1
- `react-router-dom`: ^7.1.3

---

The integration is now complete and production-ready! 🎉

