'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { Links } from "@/types/components/navbar";
import { Button } from "../ui/button";
import { LogOut } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {

    const pathname = usePathname();
    const router = useRouter();
    const logout = useAuthStore((state) => state.logout);

    const links: Links[] = [
        { href: "/users", label: "Usuarios" },
        { href: "/posts", label: "Posts" },
        { href: "/books", label: "Libros" },
    ];

    const handleLogout = async () => {
        // llamamos al Route Handler para eliminar las cookies del servidor
        await fetch('/api/auth/logout', { method: 'POST' });
        logout(); // limpia el store
        router.replace('/login');
    };

    return (
        <>
            <header className="px-10 py-4 hidden md:block">
                <nav className="flex justify-between items-center">
                    <div>
                        <Link href={"/users"} className="font-bold text-2xl">Prueba</Link>
                    </div>
                    <div className="flex space-x-5 items-center">
                        {links.map(link => (
                            <div key={link.href}>
                                <Link href={link.href} className="flex flex-col items-start w-fit">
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
                </nav>
            </header>
            <div className="w-full h-px border border-gray-200"></div>
        </>
    )
}
