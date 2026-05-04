import express from 'express'
import { getClasesRegistro, getClaseRegistroDia, crearClaseRegistro, insertarRegistro, insertarNoAsistencia, eliminarClaseRegistro } from '../controllers/claseRegistroController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getClasesRegistro)
    .post(verificarToken, crearClaseRegistro)
    

router.route('/dia')
    .get(verificarToken, getClaseRegistroDia)

router.route('/:id')
    .delete(verificarToken, eliminarClaseRegistro)
    .post(verificarToken, insertarRegistro)

router.route('/noAsistencia/:id')
    .post(verificarToken, insertarNoAsistencia)

export default router