import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page') || '1';

    const res = await fetch(`https://reqres.in/api/users?page=${page}`, {
        headers: {
            'x-api-key': process.env.REQRES_API_KEY!,
        },
    });

    const data = await res.json();
    return NextResponse.json(data);
}