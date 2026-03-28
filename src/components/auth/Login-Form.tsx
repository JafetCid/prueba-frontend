'use client';

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '../ui/button'
import { FieldGroup, FieldSet } from '../ui/field'
import { InputDemo } from '@/components/shared/Input-Form'
import { loginSchema, LoginValues } from '@/lib/schemas/auth.schema';
import { useRouter } from 'next/navigation'
import { loginService } from '@/services/auth.service'
import { useAuthStore } from '@/store/authStore'
import { toast } from 'sonner'

export default function LoginForm() {

    const router = useRouter();
    const setToken = useAuthStore((state) => state.setLogin);
    const [error, setError] = useState<string>('');
    const [isPending, setIsPending] = useState<boolean>(false);

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginValues) => {
        setError(''); // limpiamos el error anterior
        setIsPending(true);
        // Llamada a la api
        const res = await loginService(data);
        setIsPending(false);

        if (res.success && res.token) {
            setToken(res.token, data.email);
            // console.log("Token recibido:", res.token); // Accede a la propiedad token
            toast.success('Bienvenido');
            router.push("/users");
        } else {
            toast.error(res.error || 'Credenciales incorrectas');
        }
    }

    return (
        <div className="flex h-screen items-center justify-center">
            <div className="w-full max-w-xs p-5 shadow-xl md:max-w-sm">
                <div className="mb-5 space-y-1">
                    <h1 className="text-2xl font-bold">Sign In</h1>
                    <h2 className="text-muted-foreground">Ingresa los siguientes datos para poder acceder</h2>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldSet>
                        <FieldGroup>
                            <InputDemo
                                label="Correo electronico"
                                placeholder="name@company.com"
                                type="email"
                                name="email"
                                register={register}
                                error={errors.email?.message}
                            />
                            <InputDemo
                                label="Contraseña"
                                placeholder="••••••••"
                                type="password"
                                name="password"
                                register={register}
                                error={errors.password?.message}
                            />
                        </FieldGroup>

                        <Button type="submit" className="py-5 cursor-pointer w-full" disabled={isPending}>
                            {isPending ? 'Iniciando sesión...' : 'Sign In'}
                        </Button>
                    </FieldSet>
                </form>
            </div>
        </div>
    )
}
