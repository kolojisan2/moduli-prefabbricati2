import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function NavigationTracker() {
    const location = useLocation();

    useEffect(() => {
        // Abbiamo rimosso la logica di tracciamento base44.
        // Se in futuro vorrai aggiungere Google Analytics, potrai farlo qui.
        
        const pageName = location.pathname === '/' ? 'Home' : location.pathname;
        console.log(`Navigazione verso: ${pageName}`);
        
    }, [location]);

    return null; // Il componente rimane invisibile
}