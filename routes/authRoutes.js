import express from 'express'
import { register, login, getUsuario, logout, getUsuarios } from '../controllers/authController.js'
import { verificarToken } from '../middleware/verificarToken.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.get('/usuarios', verificarToken, getUsuario)
router.post('/logout', logout)
router.get('/',verificarToken, getUsuarios)

export default router
    