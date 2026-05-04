import prisma from "../lib/prisma.js"
import { dateISO } from "../helpers/dateISO.js"

const getTareas = async (req,res) =>{
    try {

        const tasks = await prisma.tarea.findMany({
            select:{
                id:true,
                tarea:true,
                estado:true,
                fecha_inicio:true,
                fecha_fin:true,
                descripcion:true,
                usuario:{
                    select:{ usuario:true}
                }
            },
            orderBy:{
                fecha_inicio: 'asc'
            }
        })

        return res.json(tasks)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno'})
    }
}

const getTasksById = async(req,res) =>{
    const id = parseInt(req.params.id)
    try {

        const tasks = await prisma.tarea.findMany({
            select:{
                id:true,
                tarea:true,
                estado:true,
                fecha_inicio:true,
                fecha_fin:true,
                descripcion:true,
                usuario:{
                    select:{ usuario:true}
                }
            },
            orderBy:{
                fecha_inicio: 'desc'
            },
            where:{
                usuario_id:id
            }
        })

        return res.json(tasks)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno'})
    }
}

const getTaskById = async(req,res) =>{

    const id = parseInt(req.params.id)
    try {

        const task = await prisma.tarea.findUnique({
            select:{
                id:true,
                tarea:true,
                estado:true,
                fecha_inicio:true,
                fecha_fin:true,
                descripcion:true,
                usuario:{
                    select:{ usuario:true, id:true}
                }
            },
            where:{id}
        })

        if(!task){
            return res.status(400).json({msg:'Tarea no encontrada'})
        }

        return res.json(task)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno'})
    }
}

const stateTask = async(req,res) =>{
    const id = parseInt(req.params.id,10)

    try {
        const tarea = await prisma.tarea.findUnique({
            where:{id}
        })

        if(!tarea){
            return res.status(400).json({
                msg: 'Tarea no encontrada'
            })
        }

        const { estado, fecha_fin } = req.body

        let fecha = null

        if(fecha_fin && fecha_fin!==''){
            fecha = new Date(fecha_fin)
        }
        

        if(estado.toLowerCase() === "pendiente" || estado.toLowerCase() === "finalizado"){
            await prisma.tarea.update({
                data:{
                  estado: estado.toLowerCase(),
                  fecha_fin:fecha
                },
                where:{
                    id
                }
            })

            return res.status(201).json({
                msg: 'Tarea actualizada'
            })

        }

        return res.status(400).json({
            msg: 'Estado de la tarea debe ser pendiente o finalizado'
        })     

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error del servidor'
        })
    }
}

const createTask = async(req,res) =>{
    try {
        const { tarea, fecha, usuario, descripcion } = req.body
        
        await prisma.tarea.create({
            data:{
                tarea:tarea,
                fecha_inicio:new Date(fecha),
                usuario_id:usuario,
                descripcion:descripcion,
                estado:'pendiente'
            }
        })

        return res.status(201).json({msg: 'Tarea creada'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error del servidor'
        })
        
    }
}

const editTask = async(req,res) =>{

    const id = parseInt(req.params.id,10)

    if(isNaN(id)){
        return res.status(400).json({msg:'Id inválido'})
    }

    try {
        const { tarea, fecha, usuario, descripcion } = req.body

        const task = await prisma.tarea.findUnique({
            where:{id}
        })

        if(!task){
            return res.status(400).json({msg:'Tarea no encontrada'})
        }

        await prisma.tarea.update({
            data:{
                tarea:tarea,
                fecha_inicio:new Date(fecha),
                usuario_id:usuario,
                descripcion:descripcion
            },
            where:{id}
        })

        return res.status(200).json({msg:'Tarea actualizada'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno'})
    }
}

const deleteTask = async(req,res)=>{
    const id = parseInt(req.params.id,10)

    if(isNaN(id)){
        return res.status(400).json({msg:'Id inválido'})
    }

    try {
        const task = prisma.tarea.findUnique({
            where:{id}
        })

        if(!task){
            return res.status(400).json({msg:'Tarea no encontrada'})
        }

        await prisma.tarea.delete({
            where:{id}
        })

        return res.status(200).json({msg:'Tarea eliminada'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno'})
    }
}

export{
    getTareas,
    getTaskById,
    getTasksById,
    stateTask,
    createTask,
    editTask,
    deleteTask
}