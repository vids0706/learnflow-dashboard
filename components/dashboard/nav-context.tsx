'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type NavPage = 'dashboard' | 'courses' | 'achievements' | 'analytics' | 'notifications' | 'settings';

interface NavContextValue {
  active: NavPage;
  setActive: (page: NavPage) => void;
}

const NavContext = createContext<NavContextValue>({
  active: 'dashboard',
  setActive: () => {},
});

export function NavProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<NavPage>('dashboard');
  return (
    <NavContext.Provider value={{ active, setActive }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  return useContext(NavContext);
}
