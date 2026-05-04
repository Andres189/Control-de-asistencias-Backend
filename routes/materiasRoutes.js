import express from 'express'
import { getMaterias, createMateria, editarMateria, deleteMateria, materiaById } from '../controllers/materiasController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getMaterias)
    .post(verificarToken, createMateria)

router.route('/:id')
    .put(verificarToken, editarMateria)
    .delete(verificarToken, deleteMateria)
    .get(verificarToken, materiaById)

export default router