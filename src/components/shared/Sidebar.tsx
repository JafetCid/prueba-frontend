'use client';

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

import { useAuthStore } from "@/store/authStore";
import { Links } from "@/types/components/navbar";
import { LogOut } from "lucide-react";
import { Button } from "../ui/button";

export default function Sidebar() {

    const pathname = usePathname();
    const router = useRouter();
    const logout = useAuthStore((state) => state.logout);

    const [isOpen, setIsOpen] = useState<boolean>(false);

    useEffect(() => {
        if (isOpen) {
            // Bloquea el scroll del body
            document.body.style.overflow = "hidden";
        } else {
            // Restaura el scroll cuando se cierra el menú
            document.body.style.overflow = "auto";
        }
    }, [isOpen]);

    const links: Links[] = [
        { href: "/users", label: "Usuarios" },
        { href: "/posts", label: "Posts" },
        { href: "/books", label: "Libros" },
    ];

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    }

    const handleLogout = async () => {
        // llamamos al Route Handler para eliminar las cookies del servidor
        await fetch('/api/auth/logout', { method: 'POST' });
        logout(); // limpia el store
        router.replace('/login');
    };

    return (
        <>
            <header className="px-5 py-4 md:hidden">
                <nav className="flex justify-between items-center h-full">
                    <div>
                        <Link href={"/"} className="font-bold text-2xl">Prueba</Link>
                    </div>
                    <button onClick={toggleSidebar} className="relative z-20 w-7 h-5 flex flex-col justify-between items-center">
                        <span className={`block h-1 w-full bg-black rounded transform transition duration-300 ease-in-out ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                        <span className={`block h-1 w-full bg-black rounded transform transition duration-300 ease-in-out ${isOpen ? "opacity-0" : "opacity-100"}`}></span>
                        <span className={`block h-1 w-full bg-black rounded transform transition duration-300 ease-in-out ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
                    </button>

                    <div className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-700 ease-in-out z-10
                        ${isOpen ? "translate-x-0 p-8" : "translate-x-full p-8"}`}
                    >
                        <div className="flex flex-col items-start gap-3 pt-10 h-dvh">
                            {links.map(link => (
                                <div key={link.href}>
                                    <Link href={link.href} onClick={() => setIsOpen(!isOpen)} className="flex flex-col px-3 items-start w-fit">
                                        {link.label}
                                        {pathname === link.href && (
                                            <span className="h-0.5 w-full bg-black"></span>
                                        )}
                                    </Link>
                                </div>
                            ))}
                            {/* botón de logout */}
                            <Button
                                variant="ghost"
                                onClick={handleLogout}
                                className="flex items-center gap-2 cursor-pointer text-red-500 hover:text-red-600 hover:bg-red-50"
                            >
                                <LogOut size={16} />
                                Cerrar sesión
                            </Button>
                        </div>
                    </div>
                </nav>
            </header>
            <div className="w-full h-px border border-gray-200"></div>
        </>
    )
}