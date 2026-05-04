import prisma from "../lib/prisma.js"
import { salonSchema } from "../validators/salonValidator.js"

const getSalones= async(req, res) =>{
    try {
        const salones = await prisma.salon.findMany({
            orderBy:{
                nombre: 'asc'
            }
        })
        res.json(salones)
    } catch (error) {
        console.log(error)
        res.status(500).json({msg: "No se pudieron obtener los salones"})
    }
}

const getSalonById = async(req,res) =>{
    
    try {

        if(isNaN(req.params.id)){
            return res.status(400).json({
                msg:'Id inválido'
            })
        }

        const id = parseInt(req.params.id,10)

        const salon = await prisma.salon.findUnique({
            where:{id}
        })

        if(!salon){
            return res.status(400).json({
                msg: 'Salón no encontrado'
            })
        }

        return res.json(salon)

        

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg:'Error interno'
        })
    }
}

const createSalon= async(req,res)=>{
    try{
        const validacion = salonSchema.safeParse(req.body)

        if(!validacion.success){
            return res.status(400).json({
                msg: 'Error de validacion',
                errores: validacion.error.errors
            })
        }
        const nombre = req.body.nombre.replace(/\s+/g, '')
        const existe = await prisma.salon.findFirst({
            where: {
                nombre
            }
        })
        if(existe){
            return res.status(400).json({msg:'Este salon ya existe'})
        }
        await prisma.salon.create({
            data: validacion.data
        })

        res.status(201).json({ msg: 'Nuevo salon creado'})
    } catch (error) {
        console.log(error)
        res.status(500).json({msg: "Error interno"})
    }
}

const editSalon = async(req,res) =>{
    try {
        if(isNaN(req.params.id)){
            return res.stauts(400).json({
                msg: 'Id inválido'
            })
        }

        const id = parseInt(req.params.id,10)
        const salonUpdated = salonSchema.safeParse(req.body)

        if(!salonUpdated.success){
            return res.status(400).json({
                msg: 'Datos inválidos'
            })
        }

        const salon = await prisma.salon.findUnique({
            where: {id}
        })

        if(!salon){
            return res.status(400).json({
                msg: 'Salón no encontrado'
            })
        }

        const { nombre }= salonUpdated.data

        await prisma.salon.update({
            where:{id},
            data:{
                nombre: nombre ?? salonUpdated.nombre
            }
        })

        return res.json({
            msg: 'Salón actualizado'
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error interno'
        })
    }
}

const deleteSalon = async(req,res)=>{
    if(isNaN(req.params.id)){
        return res.status(400).json({
            msg: 'Id inválido'
        })
    }

    try {
        const id = parseInt(req.params.id)

        const salon = await prisma.salon.findUnique({
            where:{id}
        })

        if(!salon){
            return res.status(400).json({
                msg: 'Salón no encontrado'
            })
        }

        await prisma.salon.delete({
            where:{id}
        })

        return res.json({msg:'Salón eliminado'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg: 'Error interno'})
    }
}

export {
    getSalones,
    getSalonById,
    createSalon,
    editSalon,
    deleteSalon
}