"use client";

import { useRouter } from 'next/navigation';
import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from 'react';

// This is a mock user type
export type UserRole = "student" | "faculty";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  facultyId?: string | null; // For students
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (role: UserRole, email?: string, password?: string) => void;
  signUp: (role: UserRole, name?: string, email?: string, password?: string) => void;
  signOut: () => void;
  linkToFaculty: (facultyCode: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to generate a simple unique ID
const generateUniqueId = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Mock database of all users
const getAllUsers = (): User[] => {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem('edusafe_all_users') || '[]');
    } catch (e) {
        return [];
    }
};

const saveAllUsers = (users: User[]) => {
    localStorage.setItem('edusafe_all_users', JSON.stringify(users));
};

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

  const setCurrentUser = (user: User | null) => {
    setUser(user);
    if (user) {
        localStorage.setItem('edusafe_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('edusafe_user');
    }
  }

  const signIn = useCallback((role: UserRole, email = 'demo@example.com', password = 'password') => {
    const allUsers = getAllUsers();
    const existingUser = allUsers.find(u => u.email === email && u.role === role);
    
    if(existingUser) {
        setCurrentUser(existingUser);
        router.push('/dashboard');
    } else {
        // For demo: if user doesn't exist, sign them up
        signUp(role, 'Demo ' + role, email, password);
    }
  }, [router]);
  
  const signUp = useCallback((role: UserRole, name = 'New User', email = 'new@example.com', password = 'password') => {
    const allUsers = getAllUsers();
    if (allUsers.find(u => u.email === email && u.role === role)) {
        // In a real app, you'd show an error
        alert('User already exists');
        return;
    }

    const newUser: User = { 
        id: generateUniqueId(),
        name, 
        email, 
        role,
        facultyId: role === 'student' ? null : undefined,
    };
    
    const updatedUsers = [...allUsers, newUser];
    saveAllUsers(updatedUsers);
    setCurrentUser(newUser);
    router.push('/dashboard');
  }, [router]);

  const signOut = useCallback(() => {
    setCurrentUser(null);
    router.push('/');
  }, [router]);

  const linkToFaculty = useCallback(async (facultyCode: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (!user || user.role !== 'student') {
        return reject(new Error("Only students can link to a faculty."));
      }

      const allUsers = getAllUsers();
      const faculty = allUsers.find(u => u.role === 'faculty' && u.id === facultyCode);

      if (!faculty) {
        return reject(new Error("Faculty code not found."));
      }
      
      const updatedUser = { ...user, facultyId: faculty.id };
      const updatedAllUsers = allUsers.map(u => u.id === user.id ? updatedUser : u);
      
      saveAllUsers(updatedAllUsers);
      setCurrentUser(updatedUser);

      resolve();
    });
  }, [user]);


  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, linkToFaculty }}>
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

    