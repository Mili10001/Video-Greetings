"use client";

import { useState, useEffect } from 'react';
import { onSnapshot, doc, DocumentData } from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useDoc<T>(collectionName: string, docId: string) {
    const firestore = useFirestore();
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!docId) {
            setLoading(false);
            return;
        }

        const docRef = doc(firestore, collectionName, docId);

        const unsubscribe = onSnapshot(docRef, (doc) => {
            if (doc.exists()) {
                setData({ id: doc.id, ...doc.data() } as unknown as T);
            } else {
                setData(null);
            }
            setLoading(false);
        }, (err) => {
            console.error(err);
            setError(err);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [firestore, collectionName, docId]);

    return { data, loading, error };
}
