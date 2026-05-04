import prisma from "../lib/prisma.js"
import { claseProgramadaSchema } from "../validators/claseProgramadaValidator.js"

const getClasesProgramadas = async(req,res) =>{
    try {
        const clasesProgramadas = await prisma.clase_programada.findMany({
            select: {
                id: true,
                dia_semana:true,
                profesor:{
                    select:{ id:true, nombre:true, paterno:true, materno:true }
                },
                materia:{
                    select:{ id:true, nombre:true, alumnos_inscritos:true, modalidad:true }
                },
                horario:{
                    select:{ id:true, hora_entrada:true, hora_salida:true }
                },
                salon:{
                    select:{ id:true, nombre:true }
                }
            },
            orderBy:[
                {
                    horario:{
                        hora_entrada: 'asc'
                    }
                },
                {
                    horario:{
                        hora_salida: 'asc'
                    }
                }
            ]
        })
        return res.status(201).json(clasesProgramadas)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al obtener clases programadas'})
    }
}

const getClasesProgramdasDia = async (req,res) =>{
    const dia = parseInt(req.params.dia,10)

    if(isNaN(dia) || dia < 1 || dia > 6){
        return res.status(400).json({msg: 'Error en el día enviado por la url'})
    }

    try {
        const clasesProgramadas = await prisma.clase_programada.findMany({
            select: {
                id: true,
                dia_semana:true,
                profesor:{
                    select:{ nombre:true, paterno:true, materno:true }
                },
                materia:{
                    select:{ nombre:true, alumnos_inscritos:true, modalidad:true }
                },
                horario:{
                    select:{ hora_entrada:true, hora_salida:true }
                },
                salon:{
                    select:{ nombre:true }
                }
            },
            where:{
                dia_semana : dia
            },
            orderBy:{
                horario:{
                    hora_entrada: 'asc'
                }
            }
        })

        if(clasesProgramadas.length === 0){
            return res.status(201).json({msg: 'No hay clases regitradas para este día'})
        }

        return res.status(201).json(clasesProgramadas)    
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error interno'})
    }

}

const crearClaseProgramada = async(req,res)=>{

    const clase = claseProgramadaSchema.safeParse(req.body)

    if(!clase.success){
        return res.status(400).json({
            msg: 'Error de validación',
            errores : clase.error.errors
        })
    }

    try {
        
        const [salonOcupado, materiaRegistrada, profesorOcupado] = await Promise.all([
            prisma.clase_programada.findFirst({
                where: {
                    dia_semana:{ equals: clase.data.dia_semana },
                    salon_id : { equals: clase.data.salon_id },
                    horario_id: { equals: clase.data.horario_id }
                }
            }),
            prisma.clase_programada.findFirst({
                where: {
                    dia_semana:{ equals: clase.data.dia_semana },
                    materia_id : { equals: clase.data.materia_id },
                    horario_id: { equals: clase.data.horario_id }
                }
            }),
            prisma.clase_programada.findFirst({
                where: {
                    dia_semana:{ equals: clase.data.dia_semana },
                    profesor_id : { equals: clase.data.profesor_id },
                    horario_id: { equals: clase.data.horario_id }
                }
            })

        ])
           
        if(salonOcupado){
            return res.status(409).json({msg: 'Este salon ya tiene una materia asignada en este horario'})
        }     

        if(materiaRegistrada){
            return res.status(409).json({msg: 'Esta materia en este horario ya esta registrada'})
        }

        if(profesorOcupado){
            return res.status(409).json({msg: 'Este profesor ya imparte una clase en este horario'})
        }

        await prisma.clase_programada.create({
            data : clase.data
        })

        return res.status(201).json({msg: "Clase insertada"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: "Error interno", error: error.message })
    }
}

const editClaseProgramada = async (req,res) =>{
    const id = parseInt(req.params.id,10)

    if(isNaN(id)){
        return res.status(400).json({msg: 'ID inválido'})
    }

    try {
        const clase = await prisma.clase_programada.findUnique({
            where:{id}
        })

        if(!clase){
            return res.status(404).json({msg: 'Clase no encontrada'})
        }

        const claseEditada = claseProgramadaSchema.safeParse(req.body)

        if(!claseEditada.success){
            return res.status(400).json({
                msg:'Error de validación'
            })
        }

        const [salonOcupado, materiaRegistrada, profesorOcupado] = await Promise.all([
            prisma.clase_programada.findFirst({
                where: {
                    dia_semana:{ equals: claseEditada.data.dia_semana },
                    salon_id : { equals: claseEditada.data.salon_id },
                    horario_id: { equals: claseEditada.data.horario_id },
                    NOT: { id }
                }
            }),
            prisma.clase_programada.findFirst({
                where: {
                    dia_semana:{ equals: claseEditada.data.dia_semana },
                    materia_id : { equals: claseEditada.data.materia_id },
                    horario_id: { equals: claseEditada.data.horario_id },
                    NOT: { id: id}
                }
            }),
            prisma.clase_programada.findFirst({
                where: {
                    dia_semana:{ equals: claseEditada.data.dia_semana },
                    profesor_id : { equals: claseEditada.data.profesor_id },
                    horario_id: { equals: claseEditada.data.horario_id },
                    NOT: { 
                        id,
                        ...(claseEditada.data.profesor_id === 0 && { profesor_id: 0 })
                    }
                }
            })
        ])
        
        if(salonOcupado){
            return res.status(409).json({msg:'Este salon ya tiene una materia asignada en este horario'})
        }

        if(materiaRegistrada){
            return res.status(409).json({msg:'Esta materia en este horario ya esta registrada'})
        }

        if(profesorOcupado){
            return res.status(409).json({msg: 'Este profesor ya imparte una clase en este horario'})
        }

        await prisma.clase_programada.update({
            where:{id},
            data: claseEditada.data
        })

        return res.status(201).json({msg:'Clase editada correctamente'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno'})
    }
}

const deleteClaseProgramada = async (req,res) =>{
    const id = parseInt(req.params.id,10)
    
    if(isNaN(id)){
        return res.status(400).json({msg: 'ID inválido'})
    }

    try {
        const clase = await prisma.clase_programada.findUnique({
            where:{id}
        })

        if(!clase){
            return res.status(404).json({ msg: 'Clase no encontrada'})
        }

        await prisma.clase_registro.deleteMany({
            where: {clase_programada_id : id}
        })

        await prisma.clase_programada.delete({
            where: {id}
        })

        return res.status(201).json({msg:'Clase eliminada'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error interno'})
    }
}

export{
    getClasesProgramadas,
    getClasesProgramdasDia,
    crearClaseProgramada,
    editClaseProgramada,
    deleteClaseProgramada
}