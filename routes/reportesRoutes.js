import express from 'express'
import { getReportes } from '../controllers/reportesController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getReportes)

export default router