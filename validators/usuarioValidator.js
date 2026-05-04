import { z } from 'zod'

const rol = ['ADMIN', 'USUARIO']

export const usuarioSchema = z.object({
    usuario: z
        .string()
        .min(3, "El nombre de usuario debe tener al menos 3 caracteres")
        .max(15, "El nombre de usuario debe tener maximo 15 caracteres"),
    password: z
        .string()
        .min(6, "La contraseña debe tener al menos 6 caracteres"),
    rol: z
        .string()
        .transform((val) => val.toUpperCase())
        .refine((val) => rol.includes(val),{
            message: 'El rol debe ser ADMIN o USUARIO'
        })
    
})