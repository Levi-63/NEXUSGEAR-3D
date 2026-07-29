import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();
const AUTH_KEY = 'nexusgear.auth.v2';
const USERS_KEY = 'nexusgear.registered_users.v2';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const register = (email, password, username) => {
    if (!email || !password || !username) {
      throw new Error('All fields are required');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (existingUsers.find((u) => u.email === email)) {
      throw new Error('An account with this email already exists');
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      username,
      email,
      password,
      createdAt: new Date().toISOString()
    };

    existingUsers.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(existingUsers));

    const userSession = { id: newUser.id, username: newUser.username, email: newUser.email };
    setUser(userSession);
    localStorage.setItem(AUTH_KEY, JSON.stringify(userSession));
    return userSession;
  };

  const login = (email, password) => {
    if (!email || !password) {
      throw new Error('Please fill in both email and password');
    }

    const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const matched = existingUsers.find((u) => u.email === email && u.password === password);

    if (!matched) {
      throw new Error('Invalid email or password');
    }

    const userSession = { id: matched.id, username: matched.username, email: matched.email };
    setUser(userSession);
    localStorage.setItem(AUTH_KEY, JSON.stringify(userSession));
    return userSession;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
