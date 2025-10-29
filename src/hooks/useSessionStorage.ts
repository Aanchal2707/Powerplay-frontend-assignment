import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook to sync state with sessionStorage.
 * @param key The sessionStorage key
 * @param initialValue The initial value if key not found
 * @returns A state tuple [storedValue, setValue]
 */
export function useSessionStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.sessionStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error("Error reading from sessionStorage", error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            if (Array.isArray(storedValue)) {
                const uniqueQueries = Array.from(new Set(storedValue));
                window.sessionStorage.setItem(key, JSON.stringify(uniqueQueries));
            } else {
                window.sessionStorage.setItem(key, JSON.stringify(storedValue));
            }
        } catch (error) {
            console.error("Error writing to sessionStorage", error);
        }
    }, [key, storedValue]);

    const setValue = useCallback((value: T | ((val: T) => T)) => {
        setStoredValue(value);
    }, []);

    return [storedValue, setValue];
}
