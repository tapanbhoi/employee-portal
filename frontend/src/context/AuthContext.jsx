import { createContext, useContext, useMemo, useState } from "react";

import * as authApi from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("employee_portal_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("employee_portal_user");
    return raw ? JSON.parse(raw) : null;
  });

  const persistSession = (session) => {
    localStorage.setItem("employee_portal_token", session.access_token);
    localStorage.setItem("employee_portal_user", JSON.stringify(session.user));
    setToken(session.access_token);
    setUser(session.user);
  };

  const signIn = async (payload) => {
    const session = await authApi.login(payload);
    persistSession(session);
  };

  const signUp = async (payload) => {
    const session = await authApi.register(payload);
    persistSession(session);
  };

  const signOut = () => {
    localStorage.removeItem("employee_portal_token");
    localStorage.removeItem("employee_portal_user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ isAuthenticated: Boolean(token), token, user, signIn, signUp, signOut }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
