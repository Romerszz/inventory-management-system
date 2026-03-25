import { createContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export { AuthContext };

const USERS = [
  { id: 1, username: "admin", password: "admin123", role: "admin", name: "Administrator" }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("inv_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const found = USERS.find(u => u.username === username && u.password === password);
    if (found) {
      const userData = { id: found.id, username: found.username, role: found.role, name: found.name };
      setUser(userData);
      localStorage.setItem("inv_user", JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("inv_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
