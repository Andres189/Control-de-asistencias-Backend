import {z} from 'zod'

const modalidades = ['unam', 'clasica']

export const materiaSchema = z.object({
    id: z.string().max(12,'Máximo 12 caracteres para materia id'),
    nombre: z.string().min(1, 'El nombre es obligatorio'),
    alumnos_inscritos: z.number().int().positive(),
    modalidad: z
    .string()
    .min(1, 'La modalidad es obligatoria')
    .transform((val) =>val.toLowerCase())
    .refine((val) => modalidades.includes(val),{
        message: 'La modalidad debe ser UNAM o clasica'
    })
}) 

export const materiaUpdateSchema = materiaSchema.partial()