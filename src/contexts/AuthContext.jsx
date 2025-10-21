import { createContext, useContext, useEffect, useState } from "react";
const AuthContext = createContext(null);
export function useAuth() {
  return useContext(AuthContext);
}
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stuga_user"));
    } catch (e) {
      return null;
    }
  });
  useEffect(() => {
    if (user) localStorage.setItem("stuga_user", JSON.stringify(user));
    else localStorage.removeItem("stuga_user");
  }, [user]);
  const login = (u) => setUser(u);
  const logout = () => setUser(null);
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
