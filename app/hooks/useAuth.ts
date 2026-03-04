import { useEffect, useState } from "react";

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for auth token
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
    setIsLoading(false);
  }, []);

  const login = () => {
    localStorage.setItem("authToken", "true");
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
  };

  return { isLoggedIn, isLoading, login, logout };
}
