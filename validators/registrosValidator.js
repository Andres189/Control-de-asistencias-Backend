import { z } from 'zod'
import { dateISO } from '../helpers/dateISO.js'
import { timeISO } from '../helpers/timeISO.js'

export const registroSchema = z.object({
    id: z.number().int().positive(),
    fecha: z.string().date().transform((val) => dateISO(val)),
    actividad : z.string(),
    hora_llegada: z.string().time().transform((val) => timeISO(val)),
    hora_salida: z.string().time().transform((val) => timeISO(val)),
    asistencia: z.number().int()
})

export const registroUpdateSchema = registroSchema.partial()