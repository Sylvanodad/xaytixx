
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: () => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  updateFollowers: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('xaytixx_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Start with 9,850 followers to let the user see the progress to 10k
    const mockUser: User = {
      id: 'google-123',
      name: 'ProGamer_X',
      email: 'gamer@gmail.com',
      avatar: 'https://picsum.photos/seed/progamer/100',
      followersCount: 9850,
      isMonetized: false,
      balance: 0,
    };
    setUser(mockUser);
    localStorage.setItem('xaytixx_user', JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('xaytixx_user');
  };

  const updateFollowers = (amount: number) => {
    if (!user) return;
    const newCount = user.followersCount + amount;
    const isNowMonetized = newCount >= 10000;
    const updatedUser = { 
      ...user, 
      followersCount: newCount, 
      isMonetized: isNowMonetized,
      balance: isNowMonetized ? user.balance + 12.50 : 0
    };
    setUser(updatedUser);
    localStorage.setItem('xaytixx_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, updateFollowers }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
