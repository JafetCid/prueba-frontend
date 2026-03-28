import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
    // se lee el accessToken desde las cookies, se usa este token porque
    // httpOnly: false permite que el middleware lo lea sin exponer el refreshToken
    const accessToken = request.cookies.get('accessToken')?.value;
    const { pathname } = request.nextUrl;

    // si no hay token e intenta acceder a alguna ruta protegida, redirige al login
    if (!accessToken && pathname !== '/login') {
        const response = NextResponse.redirect(new URL('/login', request.url));
        // esto evita que el navegador cachee la página protegida
        response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
        return response;
    }

    // si hay token e intenta acceder al login, redirige a /users
    if (accessToken && pathname === '/login') {
        return NextResponse.redirect(new URL('/users', request.url));
    }

    return NextResponse.next();
}

// rutas donde se aplicara el middleware
export const config = {
    matcher: ['/login', '/users/:path*', '/books/:path*', '/posts/:path*',],
}