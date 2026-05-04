import prisma from "../lib/prisma.js"
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { usuarioSchema } from "../validators/usuarioValidator.js"
import { loginSchema } from "../validators/loginValidator.js"

const register = async(req,res) =>{
    const validacion = usuarioSchema.safeParse(req.body)

    if(!validacion.success){
        return res.status(400).json({
            msg: 'Daton invalidos',
            errores: validacion.error.errors
        })
    }

    const { usuario, password, rol } = validacion.data

    try {

        const existe = await prisma.usuario.findUnique({
            where:{
                usuario
            }
        })

        if(existe){
            return res.status(400).json({mag:'Este usuario ya está registrado'})
        }
        
        const hashedPassword = await bcrypt.hash(password, 10)

        const nuevoUsuario = await prisma.usuario.create({
            data:{
                usuario,
                password: hashedPassword,
                rol
            },
            select:{
                id: true,
                usuario: true,
                rol: true
            }
        })

        return res.status(201).json(nuevoUsuario)

    } catch (error) {
        console.log(error)   
        res.status(500).json({ msg: 'Error al registrar el usuario' })
    }

}

const login = async(req,res) =>{
    const validacion = loginSchema.safeParse(req.body)

    if(!validacion.success){
        return res.status(401).json({
            msg: 'Datos inválidos',
            errores: validacion.error.errors
        })
    }

    const { usuario, password} = validacion.data

    try {
        const usuarios = await prisma.usuario.findUnique({
            where:{
                usuario
            }
        })

        if(!usuarios){
            return res.status(401).json({msg:'Credenciales incorrectas'})
        }

        const passwordValido = await bcrypt.compare(password, usuarios.password)

        if(!passwordValido){
            return res.status(401).json({msg:'Credenciales incorrectas'})
        }
        
        /*
            Creamos un token con el ID y el rol del usuario, firmado con una clave secreta (JWT_SECRET) y expiración de 1 día
        */
        const token = jwt.sign(
            {id: usuarios.id, rol: usuarios.rol, usuario: usuarios.usuario},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        )
        /*
            Guardamos el token en una cookie segura
            httpOnly: solo accesible por el backend.
            secure: solo se envía por HTTPS (activado en producción).
            sameSite: 'strict': evita ataques CSRF.
            maxAge: 24 horas.
        */

        res.cookie('token', token, {
            httpOnly: true,
            secure:process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 1000 * 60 * 60 *24 //1 Día
        })

        res.json({
            msg: 'Login exitoso',
            usuario:{
                id: usuarios.id,
                usuario: usuarios.usuario,
                rol: usuarios.rol
            }
        })


    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: 'Error de login' })
    }
}

const getUsuario = async(req,res)=> {

    try {
        const usuario = await prisma.usuario.findUnique({
            where:{ id: req.usuario.id },
            select:{ id:true, usuario:true, rol:true }
        })
    
        if(!usuario){
            return res.status(404).json({msg: 'Usuario no encontrado'})
        }
        res.status(200).json(usuario)
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: 'Error al obtner el usuario'})
    }

}

const getUsuarios = async(req,res)=>{
    try {
        const usuarios = await prisma.usuario.findMany({
            select:{id:true, usuario:true}
        })

        if(!usuarios){
            return res.status(400).json({msg:'Usuarios no encontrados'})
        }

        res.status(200).json(usuarios)
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: 'Error al obtener usuarios'})
    }
}

const logout = async(req,res) =>{
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        })
    
        return res.json({msg: 'Sesion cerrada correctamente'})
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: 'Error al cerrar sesion'})
    }
}

export{
    register,
    login,
    getUsuario,
    getUsuarios,
    logout
}