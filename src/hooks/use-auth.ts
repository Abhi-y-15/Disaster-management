"use client";

import { useRouter } from 'next/navigation';
import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from 'react';

// This is a mock user type
type User = {
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (email?: string, name?: string) => void;
  signUp: (name?: string, email?: string) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking auth state from localStorage
    try {
      const storedUser = localStorage.getItem('edusafe_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('edusafe_user');
    }
    setLoading(false);
  }, []);

  const signIn = useCallback((email = 'demo@example.com', name = 'Demo User') => {
    const mockUser = { name, email };
    localStorage.setItem('edusafe_user', JSON.stringify(mockUser));
    setUser(mockUser);
    router.push('/dashboard');
  }, [router]);
  
  const signUp = useCallback((name = 'New User', email = 'new@example.com') => {
    const mockUser = { name, email };
    localStorage.setItem('edusafe_user', JSON.stringify(mockUser));
    setUser(mockUser);
    router.push('/dashboard');
  }, [router]);

  const signOut = useCallback(() => {
    localStorage.removeItem('edusafe_user');
    setUser(null);
    router.push('/');
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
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
