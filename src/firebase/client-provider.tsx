'use client';
import {useEffect, useState} from 'react';
import {initializeApp, type FirebaseApp} from 'firebase/app';
import {Auth, getAuth} from 'firebase/auth';
import {Firestore, getFirestore} from 'firebase/firestore';

import {firebaseConfig} from './config';
import {FirebaseProvider} from './provider';

type FirebaseInstances = {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

// We only want to initialize this once, but we need to be on the client to do so.
let firebaseInstances: FirebaseInstances | null = null;
function getFirebaseInstances() {
  if (typeof window !== 'undefined' && !firebaseInstances) {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    firebaseInstances = {app, auth, firestore};
  }
  return firebaseInstances;
}

export function FirebaseClientProvider({children}: {children: React.ReactNode}) {
  const [instances, setInstances] = useState(getFirebaseInstances());
  useEffect(() => {
    if (!instances) {
      setInstances(getFirebaseInstances());
    }
  }, [instances]);

  if (!instances) {
    return null;
  }

  return (
    <FirebaseProvider
      app={instances.app}
      auth={instances.auth}
      firestore={instances.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
