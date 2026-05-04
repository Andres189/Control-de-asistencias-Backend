import express from 'express'
import { getSalonesApartado,getSalonesApartadoFecha, crearSalonesApartado, eliminarApartado, registrarSalonApartado, registrarNoAsistencia } from '../controllers/salonesApartadosController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getSalonesApartado)
    .post(verificarToken, crearSalonesApartado)

router.route('/fecha')
    .get(verificarToken, getSalonesApartadoFecha)

router.route('/:id')
    .delete(verificarToken, eliminarApartado)
    .post(verificarToken, registrarSalonApartado)

router.route('/noAsistencia/:id')
    .post(verificarToken, registrarNoAsistencia)


export default router