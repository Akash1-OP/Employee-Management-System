import React, { createContext, useState, useEffect } from "react";
import { setLocalStorage, LocalStorage } from "../utils/localStorag";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  
  const [authData, setAuthData] = useState({ employees: [], admin: [] });

  useEffect(() => {
    setLocalStorage();
    const { employees, admin } = LocalStorage();
    setAuthData({ employees, admin });
  }, []);

  return (
    <AuthContext.Provider value={{ authData }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;