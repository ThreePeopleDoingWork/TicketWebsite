/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { User } from '@/types';

const mockOrganizer: User = {
  id: 'org1',
  name: 'Organizer',
  email: 'organizer@example.com',
  phone: '+8801700000000',
  role: 'organizer',
};
const mockCustomer: User = {
  id: '1',
  name: 'Guest',
  email: 'guest@example.com',
  phone: '+8801712345678',
  role: 'customer',
};

interface AuthContextType {
  user: User | null;
  login: (role: 'user' | 'organizer') => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === 'undefined') return null;

    const storedUser = localStorage.getItem('user_session');
    if (!storedUser) return null;

    try {
      return JSON.parse(storedUser) as User;
    } catch (e) {
      console.error('Failed to parse user session', e);
      localStorage.removeItem('user_session');
      return null;
    }
  });
  const [isLoading] = useState(false);

  const login = (role: 'user' | 'organizer') => {
    const userToLogin = role === 'organizer' ? mockOrganizer : mockCustomer;
    
    setUser(userToLogin);
    localStorage.setItem('user_session', JSON.stringify(userToLogin));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user_session');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
