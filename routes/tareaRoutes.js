import express from 'express'
import { verificarToken } from '../middleware/verificarToken.js'
import { getTareas, getTasksById, getTaskById, stateTask, createTask, editTask, deleteTask } from '../controllers/tareaController.js'

const router = express.Router()

router.route('/')
    .get(verificarToken, getTareas)
    .post(verificarToken, createTask)

router.route('/:id')
    .get(verificarToken, getTasksById)
    .post(verificarToken, stateTask)
    .put(verificarToken, editTask)
    .delete(verificarToken, deleteTask)

router.route('/usuario/:id')
    .get(verificarToken, getTaskById)


export default router