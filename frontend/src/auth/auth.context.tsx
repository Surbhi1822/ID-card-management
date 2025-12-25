import { createContext, useContext, useState } from "react";
import api from "../api/axios.ts";
import type { ApiResponse, LoginData, UserRole } from "../types/types.ts";

interface AuthContextType {
  token: string | null;
  role: UserRole | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );
  const [role, setRole] = useState<UserRole | null>(
    localStorage.getItem("role") as UserRole | null
  );

  const login = async (email: string, password: string) => {
    const res = await api.post<ApiResponse<LoginData>>("/auth/login", {
      email,
      password,
    });

    const { token, user } = res.data.data;

    localStorage.setItem("token", token);
    localStorage.setItem("role", user.role);

    setToken(token);
    setRole(user.role);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
