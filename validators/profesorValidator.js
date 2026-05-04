import { z } from 'zod'

export const profesorSchema = z.object({
    id: z.number().int().positive(),
    nombre: z.string().min(1, 'El nombre es obligatorio'),
    paterno: z.string().min(1, 'El apellido es obligatorio'),
    materno: z.string().min(1, 'El apellido es obligatorio')
})

export const profesorUpdateSchema = profesorSchema.partial()