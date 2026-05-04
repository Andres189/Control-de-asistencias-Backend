import express from 'express'
import { getHistorico, archivar, getHistoricoFiltros } from '../controllers/historicoController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getHistorico)

router.route('/archivar')
    .post(verificarToken, archivar)

router.route('/horario')
    .get(verificarToken, getHistoricoFiltros)

export default router