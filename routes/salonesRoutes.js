import express from 'express'
import { getSalones,createSalon, getSalonById, editSalon, deleteSalon } from '../controllers/salonesController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getSalones)
    .post(verificarToken, createSalon)

router.route('/:id')
    .get(verificarToken, getSalonById)
    .put(verificarToken, editSalon)
    .delete(verificarToken, deleteSalon)

export default router