import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Comprobar si hay un usuario en localStorage al cargar
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Función de login
  const login = (username, password) => {
    // En un entorno real, aquí se haría una llamada a una API
    // Para este ejemplo, usamos credenciales hardcodeadas
    if (username === 'admin' && password === 'admin123') {
      const user = { username, role: 'admin' };
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    } else {
      setError('Credenciales incorrectas');
      return false;
    }
  };

  // Función de logout
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const value = {
    currentUser,
    login,
    logout,
    error,
    setError,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};