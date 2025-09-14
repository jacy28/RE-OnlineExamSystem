import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState("student"); // "student" | "teacher"
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    // fake login
    setUser({ username });
    setRole(username === "admin" ? "teacher" : "student");
  };

  const logout = () => {
    setUser(null);
    setRole("student");
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
