import React, { createContext, useContext, useState, useEffect } from "react";
import api from "./api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [loading, setLoading] = useState(!!token);

  useEffect(() => {
    if (token) fetchMe();
    else setUser(null);
    // eslint-disable-next-line
  }, [token]);

  async function fetchMe() {
    setLoading(true);
    try {
      const res = await api.get("/users/me");
      setUser(res.data);
      setRole(res.data?.role || localStorage.getItem("role"));
      localStorage.setItem("role", res.data?.role || "");
    } catch (err) {
      console.error("fetchMe error", err?.response || err);
      logout();
    } finally {
      setLoading(false);
    }
  }

  const login = (jwt, roleFromServer = null) => {
    setToken(jwt);
    localStorage.setItem("token", jwt);
    if (roleFromServer) {
      setRole(roleFromServer);
      localStorage.setItem("role", roleFromServer);
    }
    fetchMe();
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setRole(null);
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ token, user, role, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
