import express from 'express'
import { getProfesores, getProfesorById, createProfesor, editarProfesor, eliminarProfesor } from '../controllers/profesoresController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.route('/')
    .get( verificarToken, getProfesores)
    .post(verificarToken, createProfesor)

router.route('/:id')
    .get(verificarToken, getProfesorById)
    .put(verificarToken, editarProfesor)
    .delete(verificarToken, eliminarProfesor)

export default router