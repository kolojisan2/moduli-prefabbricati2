import React, { createContext, useState, useContext, useEffect } from 'react';

// Abbiamo rimosso gli import di base44, appParams e SDK che causavano errori

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Impostiamo tutto su valori predefiniti "sicuri" (non autenticato, niente caricamento)
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [appPublicSettings, setAppPublicSettings] = useState({});

  useEffect(() => {
    // Non facciamo più chiamate ai server, il sito è subito pronto
    setIsLoadingAuth(false);
    setIsLoadingPublicSettings(false);
  }, []);

  // Funzioni "vuote" per non rompere i bottoni esistenti nel sito
  const logout = () => {
    console.log("Logout cliccato (funzione disabilitata)");
    window.location.href = '/';
  };

  const navigateToLogin = () => {
    console.log("Login cliccato (funzione disabilitata)");
  };

  const checkAppState = () => {
    // Non fa nulla, ma evita errori se chiamato da altri componenti
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      appPublicSettings,
      logout,
      navigateToLogin,
      checkAppState
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};