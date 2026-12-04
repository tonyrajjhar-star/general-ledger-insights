import { createContext, useContext, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import type { Portfolio } from "@/lib/bankx-data";

interface Ctx {
  portfolio: Portfolio;
  setPortfolio: (p: Portfolio) => void;
  followed: Set<string>;
  toggleFollow: (id: string) => boolean;
}
const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }): ReactElement {
  const [portfolio, setPortfolio] = useState<Portfolio>("Retail Banking");
  const [followed, setFollowed] = useState<Set<string>>(new Set());
  const toggleFollow = (id: string) => {
    const next = new Set(followed);
    const now = !next.has(id);
    if (now) {
      next.add(id);
    } else {
      next.delete(id);
    }
    setFollowed(next);
    return now;
  };
  return (
    <AppCtx.Provider value={{ portfolio, setPortfolio, followed, toggleFollow }}>
      {children}
    </AppCtx.Provider>
  );
}

export function useApp(): Ctx {
  const c = useContext(AppCtx);
  if (!c) {
    throw new Error("useApp must be inside AppProvider");
  }
  return c;
}
