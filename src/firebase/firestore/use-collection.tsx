"use client";

import { useState, useEffect } from 'react';
import { onSnapshot, collection, query, where, Query, DocumentData, collectionGroup } from 'firebase/firestore';
import { useFirestore } from '../provider';

interface UseCollectionOptions {
    field?: string;
    operator?: any;
    value?: any;
}

export function useCollection<T>(path: string, options?: UseCollectionOptions) {
    const firestore = useFirestore();
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let q: Query<DocumentData>;
        
        const isCollectionGroup = path.includes('/+/');
        const collectionName = isCollectionGroup ? path.split('/+/')[1] : path;
        
        const ref = isCollectionGroup 
            ? collectionGroup(firestore, collectionName) 
            : collection(firestore, path);

        if (options && options.field && options.value) {
            q = query(ref, where(options.field, options.operator, options.value));
        } else {
            q = query(ref);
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
    }, [firestore, path, options?.field, options?.operator, options?.value]);

    return { data, loading, error };
}
