import React, { createContext, useState, useEffect, useContext } from 'react';
import { authAPI } from '../utils/api';

const AuthContext = createContext(null);

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error('useAuth must be used within an AuthProvider');
	}
	return context;
};

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [token, setToken] = useState(null);
	const [loading, setLoading] = useState(true);

	// Initialize auth state from storage
	useEffect(() => {
		const storedToken = localStorage.getItem('token') || sessionStorage.getItem('token');
		const storedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
		
		if (storedToken && storedUser) {
			try {
				setToken(storedToken);
				setUser(JSON.parse(storedUser));
			} catch (error) {
				console.error('Error parsing stored user:', error);
				clearAuth();
			}
		}
		setLoading(false);
	}, []);

	const clearAuth = () => {
		localStorage.removeItem('token');
		localStorage.removeItem('user');
		sessionStorage.removeItem('token');
		sessionStorage.removeItem('user');
		sessionStorage.removeItem('authEmail');
		sessionStorage.removeItem('authType');
		setToken(null);
		setUser(null);
	};

	const signup = async (data) => {
		try {
			const response = await authAPI.signup(data);
			// Store email and type for OTP verification
			sessionStorage.setItem('authEmail', data.email);
			sessionStorage.setItem('authType', data.type);
			return response.data;
		} catch (error) {
			throw error.response?.data || { message: error.message };
		}
	};

	const login = async (data) => {
		try {
			const response = await authAPI.login(data);
			// Store email and type for OTP verification
			sessionStorage.setItem('authEmail', data.email);
			sessionStorage.setItem('authType', data.type);
			return response.data;
		} catch (error) {
			throw error.response?.data || { message: error.message };
		}
	};

	const verifyOtp = async (email, code) => {
		try {
			const response = await authAPI.verifyOtp({ email, code });
			const { token: newToken, user: userData } = response.data;
			
			// Store token and user
			localStorage.setItem('token', newToken);
			localStorage.setItem('user', JSON.stringify(userData));
			setToken(newToken);
			setUser(userData);
			
			// Clear temporary auth data
			sessionStorage.removeItem('authEmail');
			sessionStorage.removeItem('authType');
			
			return response.data;
		} catch (error) {
			throw error.response?.data || { message: error.message };
		}
	};

	const logout = async () => {
		try {
			await authAPI.logout();
		} catch (error) {
			console.error('Logout error:', error);
		} finally {
			clearAuth();
		}
	};

	const value = {
		user,
		token,
		loading,
		isAuthenticated: !!user && !!token,
		signup,
		login,
		verifyOtp,
		logout,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

