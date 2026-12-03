import { useEffect, useState } from 'react';

// Conserva el estado al recargar la página, como en el ejemplo de Danel.
export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) ?? initialValue : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Los favoritos siguen funcionando aunque el navegador no permita guardarlos.
        }
    }, [key, value]);

    return [value, setValue];
}
