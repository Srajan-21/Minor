// Mock API implementation
const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  avatar: 'https://ui-avatars.com/api/?name=Test+User'
};

const mockToken = 'mock-jwt-token';

// Helper to simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const authAPI = {
  signup: async (data) => {
    await delay(1000);
    return {
      data: {
        message: 'Signup successful',
        user: { ...mockUser, ...data }
      }
    };
  },

  login: async (data) => {
    await delay(1000);
    // Simulate successful login for any non-empty credentials
    if (data.email && data.password) {
      return {
        data: {
          message: 'Login successful',
          // The context expects this structure based on previous code
          // But verifyOtp is what actually sets the token usually in this flow?
          // Let's look at AuthContext. login returns data, then verifyOtp is called?
          // Wait, AuthContext.jsx says:
          // login calls authAPI.login, then stores email/type.
          // verifyOtp calls authAPI.verifyOtp, then stores token/user.
          // So login just needs to return success.
        }
      };
    }
    throw { response: { data: { message: 'Invalid credentials' } } };
  },

  verifyOtp: async (data) => {
    await delay(1000);
    if (data.code === '123456') { // Mock OTP
      return {
        data: {
          token: mockToken,
          user: mockUser
        }
      };
    }
    throw { response: { data: { message: 'Invalid OTP' } } };
  },

  logout: async () => {
    await delay(500);
    return { data: { message: 'Logged out' } };
  }
};

const api = {
  // Mock axios instance methods if needed elsewhere
  get: async () => { await delay(500); return { data: [] }; },
  post: async () => { await delay(500); return { data: {} }; },
  interceptors: {
    request: { use: () => {} },
    response: { use: () => {} }
  }
};

export default api;


