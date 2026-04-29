import React, { createContext, useContext, useState } from "react";

interface UserProfile {
  email: string;
  name: string;
  uid: string;
}

interface AuthContextType {
  user: UserProfile | null;
  login: (e: string, p: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (e: string, p: string, n: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem("lms_user_session");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email: string, password: string) => {
    // Mock login logic
    if (!password) throw new Error("Password required");
    const mockUser: UserProfile = {
      uid: "mock-uid-" + email.split("@")[0],
      email: email,
      name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
    };
    localStorage.setItem("lms_user_session", JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const loginWithGoogle = async () => {
    // Mock Google login
    const mockUser: UserProfile = {
      uid: "mock-google-uid",
      email: "google.user@example.com",
      name: "Google Learner",
    };
    localStorage.setItem("lms_user_session", JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const register = async (email: string, psw: string, name: string) => {
    // Mock registration
    if (!psw) throw new Error("Password required");
    const mockUser: UserProfile = {
      uid: "mock-uid-" + Date.now(),
      email: email,
      name: name,
    };
    localStorage.setItem("lms_user_session", JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const logout = async () => {
    localStorage.removeItem("lms_user_session");
    setUser(null);
  };

  const loading = false;

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthProvider missing");
  return ctx;
};
