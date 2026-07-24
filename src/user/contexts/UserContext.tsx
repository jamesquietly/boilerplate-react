import { useState, type ReactNode, useCallback } from 'react';
import useGetUser from '../hooks/useGetUser';
import type { User } from '../interfaces/User';
import { UserContext } from '../hooks/useUser';

const UNSET = Symbol('unset');

export function UserProvider({ children }: { children: ReactNode }) {
  const { data, isLoading } = useGetUser();
  const [manualUser, setManualUser] = useState<User | typeof UNSET | null>(
    UNSET,
  );

  const handleSetUser = useCallback((user: User | null) => {
    setManualUser(user);
  }, []);

  const user = manualUser !== UNSET ? manualUser : (data ?? null);

  return (
    <UserContext.Provider value={{ user, setUser: handleSetUser, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}
