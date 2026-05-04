import { z } from 'zod'

//formato HH:mm
const horaRegex = /^([01]\d|2[0-3]):([0-5]\d)$/


const horaSchema = z.string()
  .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Formato inválido (HH:mm)')
  .transform(hora => new Date(`1970-01-01T${hora}:00.000Z`))

export const horarioSchema = z.object({
  hora_entrada: horaSchema,
  hora_salida: horaSchema,
}).refine(
  (data) => data.hora_salida > data.hora_entrada,
  {
    message: 'La hora de salida debe ser posterior a la hora de entrada',
    path: ['hora_salida'],
  }
)