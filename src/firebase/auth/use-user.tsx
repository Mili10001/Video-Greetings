'use client';

import {useEffect, useState} from 'react';
import {onAuthStateChanged, type User} from 'firebase/auth';

import {useAuth} from '../provider';

export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });

    // On initial mount, we are always loading, even if auth object is available
    // This ensures server and client have same initial state.
    setLoading(true);

    return () => unsubscribe();
  }, [auth]);

  return {user, loading};
}
