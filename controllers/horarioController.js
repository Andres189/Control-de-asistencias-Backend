import prisma from "../lib/prisma.js"
import { horarioSchema } from "../validators/horarioValidator.js"

const getHorarios= async (req, res) =>{
    try {
        const horarios = await prisma.horario.findMany({
            orderBy: [
                {
                    hora_entrada: 'asc'
                },
                {
                    hora_salida: 'asc'
                }
            ]
        })
        return res.status(201).json(horarios)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg: 'Error al obtener horarios'})
    }
}

const createHorario = async (req,res) =>{
    
    try {
        const horario = horarioSchema.safeParse(req.body)
        if(!horario.success){
            return res.status(400).json({
                msg: horario.error.issues[0].message
            })
        }

        const existe = await prisma.horario.findFirst({
            where:{
                hora_entrada: horario.data.hora_entrada,
                AND:{
                    hora_salida: horario.data.hora_salida
                }
            }
        })

        if(existe){
            return res.status(400).json({
                msg: 'Este horario ya existe'
            })
        }

        await prisma.horario.create({
            data: horario.data
        })

        return res.status(200).json({
            msg: 'Horario creado'
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error interno'
        })
    }
}

const getHorarioById= async(req,res) =>{
    const id = parseInt(req.params.id,10)
    try {
        const horario = await prisma.horario.findUnique({
            where:{id}
        })

        if(!horario){
            return res.status(400).json({
                message: 'Horario no encontrado'
            })
        }

        return res.json(horario)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al buscar horario'})
    }
}

const deleteHorario = async (req,res) =>{
    if(isNaN(req.params.id)){
        return res.status(400).json({
            msg: 'Id inválido'
        })
    }
    const id = parseInt(req.params.id)

    try {
        const existe = await prisma.horario.findUnique({
            where:{id}
        })
        if(!existe){
            return res.status(400).json({
                msg: 'Horario no encontrado'
            })
        }
        await prisma.horario.delete({
            where: {id}
        })

        return res.json({
            msg: 'Horario eliminado'
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error interno o de relaciones'
        })
    }
}

const editHorario = async(req,res)=>{
    const id = parseInt(req.params.id,10)

    try {
        const horario = horarioSchema.safeParse(req.body)
        if(!horario.success){
            return res.status(400).json({
                msg: horario.error.issues[0].message
            })
        }

        const existe = await prisma.horario.findUnique({
            where:{id}
        })
        if(!existe){
            return res.status(400).json({
                msg: 'Horario no encontrado'
            })
        }

        const {hora_entrada, hora_salida} = horario.data

        await prisma.horario.update({
            where:{id},
            data: {
                hora_entrada: hora_entrada ?? existe.hora_entrada,
                hora_salida: hora_salida ?? existe.hora_salida
            }
        })
        return res.status(201).json({
            msg: 'Horario editado'
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error interno'
        })
    }
    
}

export{
    getHorarios,
    createHorario,
    getHorarioById,
    deleteHorario,
    editHorario
}