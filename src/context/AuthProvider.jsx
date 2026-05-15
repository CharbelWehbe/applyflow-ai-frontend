import { useState, useEffect, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import { getMe } from "../api/auth.api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await getMe();
        setUser(res.data.user);
      } catch {
        setUser(null);
        localStorage.removeItem("token");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const loginUser = (token, userData) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

  const logoutUser = () => {
    localStorage.removeItem("token");
    // localStorage.removeItem("user");
    setUser(null);
  };

  const refreshUser = useCallback(async () => {
    try {
      const res = await getMe();
      setUser(res.data.user);
      //   localStorage.setItem("user", JSON.stringify(res.data.user));
    } catch (e) {
      console.error("Failed to refresh user", e);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, loginUser, logoutUser, setUser, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
