import { LoginValues } from "@/lib/schemas/auth.schema";

export const loginService = async (credentials: LoginValues) => {
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });

        const data = await response.json();

        if (!response.ok) {
            return { error: data.error || "Credenciales incorrectas", success: false };
        }

        return { token: data.token, success: true };
    } catch (error) {
        return { error: "Error de conexión con el servidor", success: false };
    }
}