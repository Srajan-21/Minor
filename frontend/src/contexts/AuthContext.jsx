/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../helper/supabaseClient';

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
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Check active session
		const getSession = async () => {
			const { data: { session } } = await supabase.auth.getSession();
			setUser(session?.user ?? null);
			setLoading(false);
		};

		getSession();

		// Listen for auth changes
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
			setUser(session?.user ?? null);
			setLoading(false);
		});

		return () => subscription.unsubscribe();
	}, []);

	const signup = async (data) => {
		const { email, password, name, type } = data;
		const { data: result, error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: {
					name,
					type,
				},
			},
		});
		if (error) throw error;
		return result;
	};

	const login = async (data) => {
		const { email, password } = data;
		const { data: result, error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});
		if (error) throw error;
		return result;
	};

	const logout = async () => {
		const { error } = await supabase.auth.signOut();
		if (error) throw error;
	};

	const value = {
		user,
		loading,
		isAuthenticated: !!user,
		signup,
		login,
		logout,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};