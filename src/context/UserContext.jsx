import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Guest",
    loggedIn: false,
  });

  const login = () => {
    setUser({ name: "Nutsa", loggedIn: true });
  };

  const logout = () => {
    setUser({ name: "Guest", loggedIn: false });
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}