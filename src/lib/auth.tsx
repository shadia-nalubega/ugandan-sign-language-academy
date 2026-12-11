import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { authApi } from "./api/services";
import type { User } from "./api/types";

interface AuthCtx {
  user: User | null;
  ready: boolean;
  setUser: (u: User | null) => void;
  logout: () => void;
}
const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    authApi
      .me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setReady(true));
  }, []);
  return (
    <Ctx.Provider
      value={{
        user,
        ready,
        setUser,
        logout: () => {
          authApi.logout();
          setUser(null);
        },
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}

export const homeFor = (u: User) =>
  u.role === "admin"
    ? "/admin"
    : u.role === "instructor"
      ? "/instructor"
      : u.onboarded
        ? "/courses"
        : "/onboarding";
