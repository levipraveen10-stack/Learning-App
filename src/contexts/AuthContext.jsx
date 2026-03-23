import { createContext, useContext, useEffect, useState } from 'react';

const AUTH_KEY = 'engineering_study_user';

function getStoredUser() {
  try {
    const raw = sessionStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setStoredUser(user) {
  if (user) {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } else {
    sessionStorage.removeItem(AUTH_KEY);
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getStoredUser());
    setLoading(false);
  }, []);

  const signUp = (email, password) => {
    const newUser = { uid: 'user-' + Date.now(), email };
    setStoredUser(newUser);
    setUser(newUser);
    return Promise.resolve({ user: newUser });
  };

  const login = (email, password) => {
    const newUser = { uid: 'user-' + Date.now(), email };
    setStoredUser(newUser);
    setUser(newUser);
    return Promise.resolve({ user: newUser });
  };

  const logout = () => {
    setStoredUser(null);
    setUser(null);
    return Promise.resolve();
  };

  const value = { user, loading, signUp, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
