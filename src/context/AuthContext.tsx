import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { dashboardData } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Initialize with mock user for demo purposes
    // In a real app, this would check for stored tokens/credentials
    const initializeAuth = async () => {
      try {
        // const storedUser = localStorage.getItem('auth-user');
        // if (storedUser) {
        //   setUser(JSON.parse(storedUser));
        //   setIsAuthenticated(true);
        // } else {
        //   // Auto-login with demo user for development
        //   setUser(dashboardData.user);
        //   setIsAuthenticated(true);
        //   localStorage.setItem('auth-user', JSON.stringify(dashboardData.user));
        // }
          setUser(dashboardData.user);
          setIsAuthenticated(true);
          localStorage.setItem('auth-user', JSON.stringify(dashboardData.user));
      } catch (error) {
        console.error('Failed to initialize auth:', error);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Mock authentication - in real app, this would be an API call
      const mockUsers = [
        dashboardData.user,
        { ...dashboardData.user, email: 'michael.chen@hhs.state.tx.us', name: 'Michael Chen', role: 'Program Manager' },
        { ...dashboardData.user, email: 'jane.smith@hhs.state.tx.us', name: 'Jane Smith', role: 'Legal Counsel' },
      ];

      const foundUser = mockUsers.find(u => u.email === email);
      if (foundUser && password === 'demo') {
        setUser(foundUser);
        setIsAuthenticated(true);
        localStorage.setItem('auth-user', JSON.stringify(foundUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('auth-user');
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('auth-user', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;