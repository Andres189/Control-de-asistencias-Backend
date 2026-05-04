import express from 'express'
import { getClasesProgramadas, getClasesProgramdasDia, crearClaseProgramada, editClaseProgramada, deleteClaseProgramada } from '../controllers/clasesProgramadasController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getClasesProgramadas)
    .post(verificarToken, crearClaseProgramada)

router.route('/dia/:dia')
    .get(verificarToken, getClasesProgramdasDia)

router.route('/:id')
    .delete(verificarToken, deleteClaseProgramada)
    .put(verificarToken, editClaseProgramada)

export default router