import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Check localStorage for persisted auth state
const getStoredAuth = () => {
  try {
    const stored = localStorage.getItem('auth');
    return stored ? JSON.parse(stored) : { isAuthenticated: false, user: null };
  } catch {
    return { isAuthenticated: false, user: null };
  }
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => getStoredAuth().isAuthenticated);
  const [user, setUser] = useState(() => getStoredAuth().user);

  // Persist auth state to localStorage
  useEffect(() => {
    localStorage.setItem('auth', JSON.stringify({ isAuthenticated, user }));
  }, [isAuthenticated, user]);

  const login = (username, password) => {
    if (username === 'testuser' && password === 'Test123') {
      setIsAuthenticated(true);
      setUser({ username });
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);