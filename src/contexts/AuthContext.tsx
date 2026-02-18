import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, ShiftType } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS: Record<string, User & { password: string }> = {
  'morning@bleu.cafe': {
    id: '1',
    email: 'morning@bleu.cafe',
    name: 'Marie Laurent',
    shift: 'morning',
    password: 'morning123',
  },
  'evening@bleu.cafe': {
    id: '2',
    email: 'evening@bleu.cafe',
    name: 'Thomas Dupont',
    shift: 'evening',
    password: 'evening123',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    const found = MOCK_USERS[email];
    if (found && found.password === password) {
      const { password: _, ...userData } = found;
      setUser(userData);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
