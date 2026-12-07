import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export interface User {
  name: string;
  initials: string;
}

interface UserContextValue {
  user: User;
  setUserName: (name: string) => void;
}

const UserContext = createContext<UserContextValue | null>(null);

const getInitials = (name: string): string =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

interface UserProviderProps {
  children: ReactNode;
}

/** Контекст "поточного користувача" — за завданням захардкоджений. */
export function UserProvider({ children }: UserProviderProps) {
  const [name, setName] = useState('Liliia Merzlykina');

  // useMemo, щоб споживачі контексту не перерендерювались без потреби
  const value = useMemo<UserContextValue>(
    () => ({
      user: { name, initials: getInitials(name) },
      setUserName: setName,
    }),
    [name]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

/** Хук доступу до користувача; кидає помилку поза UserProvider. */
export function useUser(): UserContextValue {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser має використовуватись усередині <UserProvider>');
  }
  return context;
}
