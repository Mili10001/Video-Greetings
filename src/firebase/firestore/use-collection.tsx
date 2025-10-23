"use client";

import { useState, useEffect } from 'react';
import { onSnapshot, collection, query, where, Query, DocumentData } from 'firebase/firestore';
import { useFirestore } from '../provider';

interface UseCollectionOptions {
    field?: string;
    operator?: any;
    value?: any;
}

export function useCollection<T>(collectionName: string, options?: UseCollectionOptions) {
    const firestore = useFirestore();
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let q: Query<DocumentData>;
        const collectionRef = collection(firestore, collectionName);

        if (options && options.field && options.value) {
            q = query(collectionRef, where(options.field, options.operator, options.value));
        } else {
            q = query(collectionRef);
        }

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const result: T[] = [];
            snapshot.forEach((doc) => {
                result.push({ id: doc.id, ...doc.data() } as unknown as T);
            });
            setData(result);
            setLoading(false);
        }, (err) => {
            console.error(err);
            setError(err);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [firestore, collectionName, options?.field, options?.operator, options?.value]);

    return { data, loading, error };
}
