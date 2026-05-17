import React, { createContext, useContext, useEffect, useState } from "react";
import { TOKEN_KEY } from "@/const";

interface AuthContextValue {
  token: string | null;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue>({ token: null, signOut: () => {} });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Consume ?token=<jwt> from auth redirect
    const params = new URLSearchParams(window.location.search);
    const incoming = params.get("token");
    if (incoming) {
      localStorage.setItem(TOKEN_KEY, incoming);
      setToken(incoming);
      params.delete("token");
      const clean = params.toString();
      window.history.replaceState({}, "", window.location.pathname + (clean ? `?${clean}` : ""));
    } else {
      setToken(localStorage.getItem(TOKEN_KEY));
    }
  }, []);

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  return <AuthContext.Provider value={{ token, signOut }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
