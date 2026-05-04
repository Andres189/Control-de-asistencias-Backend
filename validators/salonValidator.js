import { z } from 'zod'

export const salonSchema = z.object({
    nombre: z.string().toUpperCase().min(1, 'El salon es obligatorio').startsWith('T', 'El nombre del salon debe inicar con T').transform(val => val.replace(/\s+/g, ''))
})