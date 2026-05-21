import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const AuthContext = createContext(null);
const VALID_EMAIL = "nandureddy81.kalluri@gmail.com";
const VALID_PASSWORD = "varshith1234";

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage("food-order-login-status", false);
  const [user, setUser] = useLocalStorage("food-order-user", null);

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail !== VALID_EMAIL || password !== VALID_PASSWORD) {
      return { ok: false, error: "Invalid Email or Password" };
    }
    setIsLoggedIn(true);
    setUser({ email: VALID_EMAIL, name: "Nandu Reddy" });
    return { ok: true };
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, isLoggedIn, login, logout }),
    [user, isLoggedIn],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}