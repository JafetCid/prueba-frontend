import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

// Route Handler para el login.
// Se maneja desde el servidor en lugar del cliente por dos razones
// 1- La API key de ReqRes nunca se expone en el bundle de JavaScript del navegador
// 2- Las cookies HttpOnly solo pueden ser escritas desde el servidor

export async function POST(request: Request) {
    const body = await request.json();

    // la API key se consume desde una variable de entorno del servidor,
    // esto evita que quede expuesta en el cliente
    const res = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.REQRES_API_KEY!,
        },
        body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
        return NextResponse.json({ error: data.error }, { status: res.status });
    }

    const cookieStore = await cookies();

    // accessToken accesible con httpOnly: false para que el middleware de Next.js
    // pueda leerlo desde el cliente y proteger las rutas
    cookieStore.set('accessToken', data.token, {
        httpOnly: false,
        secure: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 1 día
    });

    // refreshToken simulado, HttpOnly para que JS no pueda accederlo
    // solo puede ser leído y eliminado desde el servidor y se simula ya que ReqRes no provee un refresh token real
    cookieStore.set('refreshToken', `refresh_${data.token}`, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 días
    });

    return NextResponse.json({ token: data.token });
}