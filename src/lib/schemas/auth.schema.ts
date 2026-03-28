import * as z from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .email("Ingrese un correo valido"),
    password: z
        .string()
        .min(6, "La contraseña debe ser mayor a 6 caracteres")
        .max(15, "La contraseña debe ser menor a 15 caracteres"),
})

export type LoginValues = z.infer<typeof loginSchema>;