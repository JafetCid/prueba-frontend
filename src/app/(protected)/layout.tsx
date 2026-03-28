'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

import Navbar from '@/components/shared/Navbar';
import Sidebar from '@/components/shared/Sidebar';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    
    const router = useRouter();
    const [isVerified, setIsVerified] = useState(false); // estado de verificación

    useEffect(() => {
        const handlePageShow = (e: PageTransitionEvent) => {
            if (e.persisted) {
                const token = Cookies.get('accessToken');
                if (!token) {
                    router.replace('/login');
                }
            }
        };

        const token = Cookies.get('accessToken');
        if (!token) {
            router.replace('/login');
        } else {
            setIsVerified(true); // solo mostramos el contenido si hay token
        }

        window.addEventListener('pageshow', handlePageShow);
        return () => window.removeEventListener('pageshow', handlePageShow);
    }, [router]);

    // mientras verifica no muestra nada
    if (!isVerified) return null;

    return (
        <div className="min-h-screen flex flex-col">
            <Sidebar />
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
        </div>
    );
}