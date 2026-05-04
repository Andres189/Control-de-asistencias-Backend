import prisma from "../lib/prisma.js"
import { profesorSchema, profesorUpdateSchema } from "../validators/profesorValidator.js"

const getProfesores = async(req,res) =>{
    try {
        const profesores= await prisma.profesor.findMany({
            orderBy:{
                paterno: 'asc'
            }
        })
        res.json(profesores)
    } catch (error) {
        console.log(error)
        res.status(500).json({msg: 'Error al obtener profesores'})
    }
}

const getProfesorById = async(req,res) =>{
    const id = parseInt(req.params.id ,10)

    if(isNaN(id)){
        return res.status(400).json({msg:'ID inválido'})
    }

    try {
        const existe = await prisma.profesor.findUnique({
            where:{
                id
            }
        })
    
        if(!existe){
            return res.status(400).json({msg:'Profesor no encontrado'})
        }

        return res.status(201).json(existe)
    } catch (error) {
        console.log(error)
        res.status(500).json({msg: 'Error al obtener profesor'})
    }

}

const createProfesor = async(req,res) =>{

    try {
        const validacion = profesorSchema.safeParse(req.body)
        const { id } = req.body
        const existe = await prisma.profesor.findUnique({
            where: {id}
        })

        if(existe){
            return res.status(400).json({ msg: 'Ya existe un profesor con este ID'})
        }

        if(!validacion.success){
            return res.status(400).json({
                msg: 'Error de validacion',
                errores: validacion.error.errors
            })
        }

        await prisma.profesor.create({
            data: validacion.data
        })

        res.status(201).json({ msg: 'Nuevo profesor creado'})
    } catch (error) {
        res.status(500).json({ msg: 'Error interno del servidor'})
        console.log(error)
    }
    
}

const editarProfesor = async(req,res) =>{
    const id = parseInt(req.params.id,10)

    //validar que el id sea numerico
    if(isNaN(id)){
        return res.status(400).json({msg:'ID inválido'})
    }
    
    //Validar que el id exista en la base de datos
    const profesor = await prisma.profesor.findUnique({
        where: { id }
    })

    if(!profesor){
        return res.status(400).json({msg:'Profesor no encontrado'})
    }

    //Escribimos los valores del body en el objeto profesor
    const profesorUpdated = profesorUpdateSchema.safeParse(req.body)

    if(!profesorUpdated.success){
        return res.status(400).json({
            msg:'Datos invalidos',
            errors: profesorUpdated.error.flatten().fieldErrors
        })
    }

    const {nombre, paterno, materno} = profesorUpdated.data

    try {
        await prisma.profesor.update({
            where: {id},
            data: {
                nombre: nombre ?? profesor.nombre,
                paterno: paterno ?? profesor.paterno,
                materno: materno ?? profesor.materno
            }
        })

        return res.json({ msg: 'Profesor actualizado correctamente'})
    } catch (error) {
        return res.status(500).json({msg: 'Error al actualizar profesor'})
    }
}

const eliminarProfesor = async(req,res) =>{
    const id = parseInt(req.params.id,10)

    if(isNaN(id)){
        return res.status(400).json({msg:'ID inválido'})
    }

    const profesor = await prisma.profesor.findUnique({
        where: {id}
    })

    if(!profesor){
        return res.status(400).json({msg:'Profesor no encontrado'})
    }

    try {
        await prisma.profesor.delete({
            where: {id}
        })
        return res.json({msg: 'Profesor eliminado'})
    } catch (error) {
        return res.json({msg: 'Error al eliminar profesor'})
    }
}

export{
    getProfesores,
    getProfesorById,
    createProfesor,
    editarProfesor,
    eliminarProfesor
}