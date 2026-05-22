import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config.js';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

// API Base URL
const API_BASE = '/api';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [jwtToken, setJwtToken] = useState(localStorage.getItem('access_token'));
  const [loading, setLoading] = useState(true);

  // ============================================================
  // FIREBASE AUTH METHODS
  // ============================================================

  const signup = async (email, password, fullName, role = 'student') => {
    // Create Firebase user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: fullName });

    // Also register on backend
    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          email: email,
          password: password,
          role: role
        })
      });

      if (!response.ok) {
        const error = await response.json();
        console.warn('Backend registration note:', error.detail);
      }
    } catch (err) {
      console.warn('Backend registration skipped:', err);
    }

    return userCredential;
  };

  const login = async (email, password) => {
    // Firebase login
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    // Also get JWT from backend
    try {
      const formData = new URLSearchParams();
      formData.append('username', email);
      formData.append('password', password);

      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
      });

      if (response.ok) {
        const data = await response.json();
        setJwtToken(data.access_token);
        setUserRole(data.role);
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('user_role', data.role);
        localStorage.setItem('user_id', data.user_id);
        localStorage.setItem('user_name', data.full_name);
      }
    } catch (err) {
      console.warn('Backend login skipped:', err);
    }

    return userCredential;
  };

  const signInWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    return result;
  };

  const logout = async () => {
    await signOut(auth);
    setJwtToken(null);
    setUserRole(null);
    setUserProfile(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_name');
  };

  // ============================================================
  // BACKEND API HELPERS
  // ============================================================

  const apiCall = async (endpoint, options = {}) => {
    const token = jwtToken || localStorage.getItem('access_token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers
    });

    if (response.status === 401) {
      // Token expired — logout
      await logout();
      throw new Error('Session expired. Please login again.');
    }

    return response;
  };

  const fetchUserProfile = async () => {
    try {
      const response = await apiCall('/auth/me');
      if (response.ok) {
        const profile = await response.json();
        setUserProfile(profile);
        setUserRole(profile.role);
        localStorage.setItem('user_role', profile.role);
      }
    } catch (err) {
      console.warn('Failed to fetch profile:', err);
    }
  };

  // ============================================================
  // ROLE HELPERS
  // ============================================================

  const hasRole = (requiredRole) => {
    return userRole === requiredRole;
  };

  const getPortalPath = () => {
    switch (userRole) {
      case 'student': return '/student';
      case 'institution': return '/institution';
      case 'company': return '/company';
      case 'startup': return '/pitch';
      default: return '/student';
    }
  };

  // ============================================================
  // AUTH STATE LISTENER
  // ============================================================

  useEffect(() => {
    // Restore role immediately so ProtectedRoute can decide after first render.
    const savedRole = localStorage.getItem('user_role');
    if (savedRole) setUserRole(savedRole);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);

      const savedToken = localStorage.getItem('access_token');
      // Fetch profile if we already have a token (even if Firebase user state is slow)
      if (savedToken) {
        setJwtToken(savedToken);
        fetchUserProfile();
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);


  // ============================================================
  // CONTEXT VALUE
  // ============================================================

  const value = {
    // Auth state
    currentUser,
    userRole,
    userProfile,
    jwtToken,
    loading,

    // Auth methods
    login,
    signup,
    logout,
    signInWithGoogle,

    // API helpers
    apiCall,
    fetchUserProfile,

    // Role helpers
    hasRole,
    getPortalPath,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

