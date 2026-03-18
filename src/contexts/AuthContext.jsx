import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authApi } from "../services/authApi";

const AuthContext = createContext(null);

const STORAGE_KEY = "auth_user_id";

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCurrentUser = useCallback(async () => {
    const storedId = localStorage.getItem(STORAGE_KEY);
    if (!storedId) {
      setIsLoading(false);
      return;
    }
    try {
      setIsLoading(true);
      const fetchedUser = await authApi.getUserById(Number(storedId));
      setUser(fetchedUser);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const loggedInUser = await authApi.login(credentials);
      localStorage.setItem(STORAGE_KEY, String(loggedInUser.id));
      setUser(loggedInUser);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    setIsLoading(true);
    try {
      const newUser = await authApi.register(userData);
      localStorage.setItem(STORAGE_KEY, String(newUser.id));
      setUser(newUser);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const isAuthenticated = () => !!user;

  const checkUsername = async (username) => {
    return authApi.checkUsernameExists(username);
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, register, logout, isAuthenticated, fetchCurrentUser, checkUsername }} >
      {children}
    </AuthContext.Provider>
  );
};
