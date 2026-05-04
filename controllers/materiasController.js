import prisma from "../lib/prisma.js"
import { materiaSchema, materiaUpdateSchema } from "../validators/materiaValidator.js"
import { z } from 'zod'

const getMaterias = async(req, res) =>{

    try {
        const materias = await prisma.materia.findMany()
        res.json(materias)
    } catch (error) {
        console.log(error)
        res.status(500).json({msg: 'Error al obtener las materias'})
    }

}

const createMateria = async(req,res) =>{
    const materia = materiaSchema.safeParse(req.body)
    const {id} = req.body
    
    const existe = await prisma.materia.findUnique({
        where : {id}
    })

    if(existe){
        return res.status(400).json({msg: 'La materia con este id ya esta registrado'})
    }

    if(!materia.success){
        return res.status(400).json({
            msg: 'Error en la validacion',
            errores: materia.error.errors
        })
    }

    try {
        await prisma.materia.create({
            data: materia.data
        })
        return res.status(201).json({msg: 'Materia creada'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg: 'Error interno'})
    }
}

const editarMateria = async(req,res) =>{
    const { id }= req.params

    const materia = await prisma.materia.findUnique({
        where: {id}
    })
    
    if(!materia){
        return res.status(400).json({msg : 'Materia no encontrada'})
    }

    const materiaUpdated = materiaUpdateSchema.safeParse(req.body)
    if(!materiaUpdated.success){
        return res.status(400).json({
            msg:'Datos invalidos',
            errors: materiaUpdated.error.flatten().fieldErrors
        })
    }

    const { nombre, alumnos_inscritos, modalidad} = materiaUpdated.data
    try {
        await prisma.materia.update({
            where: {id},
            data:{
                nombre : nombre ?? materia.nombre,
                alumnos_inscritos : alumnos_inscritos ?? materia.alumnos_inscritos,
                modalidad : modalidad ?? materia.modalidad
            }
        })

        return res.status(201).json({msg: 'Materia actualizada'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg: 'Error interno'})
    }
}

const deleteMateria = async (req,res)=>{
    
    const { id } = req.params

    const materia = await prisma.materia.findUnique({
        where : {id}
    })

    if(!materia){
        return res.status(400).json({msg : 'Materia no encontrada'})
    }

    try {
        await prisma.materia.delete({
            where: {id}
        })
        return res.json({msg:'Materia eliminada'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno o de relaciones'})
    }

}

const materiaById = async(req,res) =>{
    const {id} = req.params
    const idUpper = id.toUpperCase()
    
    try {
        const materia = await prisma.materia.findUnique({
            where: {id: idUpper}
        })

        if(!materia){
            return res.status(400).json({msg: 'Materia no encontrada'})
        }

        res.json(materia)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al buscar materia'})
    }
}

export{
    getMaterias,
    createMateria,
    editarMateria,
    deleteMateria,
    materiaById
}