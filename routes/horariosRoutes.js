import express from 'express'
import { getHorarios, createHorario, getHorarioById, deleteHorario, editHorario } from '../controllers/horarioController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getHorarios)
    .post(verificarToken, createHorario)
router.route('/:id')
    .get(verificarToken, getHorarioById)
    .delete(verificarToken, deleteHorario)
    .put(verificarToken, editHorario)

export default router