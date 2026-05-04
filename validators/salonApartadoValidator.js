import { z } from 'zod'

export const salonApartadoSchema = z.object({
    fecha: z.string().date("No cumple con el formato fecha YYYY-MM-DD"),
    horario_id: z.number().int().positive('El horario_id debe ser un número positivo'),
    salon_id: z.number().int().positive('El salon_id debe ser un número positivo'),
    materia_id: z.string(),
    profesor_id: z.number().int().min(0, 'El profesor_id debe ser un número mayor o igual a 0')
})