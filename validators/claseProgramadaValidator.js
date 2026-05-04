import { z } from 'zod'

export const claseProgramadaSchema = z.object({
    dia_semana : z.number().int().min(1,"El día de la semana debe ser entre 1 y 6").max(6, "El día de la semana debe ser entre 1 y 6"),
    horario_id: z.number().int().positive('El horario_id debe ser un número positivo'),
    salon_id: z.number().int().positive('El salon_id debe ser un número positivo'),
    materia_id: z.string(),
    profesor_id: z.number().int().min(0, 'El profesor_id debe ser un número mayor o igual a 0')

}) 