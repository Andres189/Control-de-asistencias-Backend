import { timeISO } from "../helpers/timeISO.js";
import prisma from "../lib/prisma.js";
import { salonApartadoSchema } from "../validators/salonApartadoValidator.js";

const getSalonesApartado = async(req,res) =>{
    try {
        const prestamo = await prisma.salon_apartado.findMany({
            select: {
                id: true,
                fecha:true,
                actividad:true,
                alumno:true,
                hora_llegada:true,
                hora_salida:true,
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
            orderBy:[
                {
                    fecha: 'desc'
                },
                {
                    horario:{
                        hora_entrada:'asc'
                    }
                }
            ]
        })
         return res.status(201).json(prestamo)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al obtener prestamos'})
    }
}

const getSalonesApartadoFecha = async(req,res) =>{
    const { fecha } = req.query
    
    if(!fecha || isNaN(Date.parse(fecha))){
        return res.status(400).json({msg: 'Fecha inválida o no enviada'})
    }

    try {
        const date = new Date(fecha)

        const apartados = await prisma.salon_apartado.findMany({
            where:{
                fecha: date
            },
            select: {
                id: true,
                fecha:true,
                actividad:true,
                alumno:true,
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
            }
        })
        return res.status(200).json(apartados)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error al obtener apartados'})
    }
}

const crearSalonesApartado = async(req,res) =>{

    const apartado = salonApartadoSchema.safeParse(req.body)

    if(!apartado.success){
        return res.status(400).json({
        msg: 'Error de validación',
        errores : apartado.error.errors
        })
    }

    const { fecha, horario_id, salon_id, materia_id, profesor_id } = apartado.data
    
    const fechaMediodia = new Date(`${fecha}T12:00:00`)
    const dia_semana = fechaMediodia.getDay()
    const fechaFormateada = new Date(`${req.body.fecha}T00:00:00.000Z`)

    if (dia_semana === 0) {
    return res.status(400).json({ msg: "No se permiten registros en domingo" })
    }
    
    try {

        const [salonOcupado, fechaOcupada] = await Promise.all([
        prisma.clase_programada.findFirst({
            where: {
            dia_semana,
            salon_id,
            horario_id,
            },
        }),
        prisma.salon_apartado.findFirst({
            where: {
            fecha: fechaFormateada,
            salon_id,
            horario_id,
            },
        }),
        ])

        if (salonOcupado) {
        return res.status(409).json({ msg: "El salón ya está ocupado en clase programada" })
        }

        if (fechaOcupada) {
        return res.status(409).json({ msg: "Este salon ya está ocupado en prestamo" })
        }

        await prisma.salon_apartado.create({
        data: {
            fecha: fechaFormateada,
            horario_id,
            salon_id,
            materia_id,
            profesor_id,
            alumno: req.body.alumno
        },
        })

        return res.status(201).json({ msg: "Apartado creado correctamente" });

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al crear apartado'})
    }
}

const eliminarApartado = async(req,res) =>{
    const id = parseInt(req.params.id)
    
    if(isNaN(id)){
        return res.status(400).json({ msg: 'Id invalido'})
    }

    try {
        const apartado = await prisma.salon_apartado.findUnique({
            where:{id}
        })
    
        if(!apartado){
            return res.status(404).json({msg:'Apartado no enonctrado'})
        }

        await prisma.salon_apartado.delete({
            where:{id}
        })

        return res.status(200).json({msg:'Apartado eliminado'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al eliminar apartado'})
    }
    

}

const registrarSalonApartado = async(req,res) =>{
    const id = parseInt(req.params.id,10)

    if(isNaN(id)){
        return res.status(400).json({
            msg: 'Id inválido'
        })
    }

    const { actividad, hora_llegada, alumno, hora_salida } = req.body

    try {

        const existe = await prisma.salon_apartado.findUnique({
            where:{id}
        })

        if(!existe){
            return res.status(400).json({
                msg: 'Registro no encontrado'
            })
        }

        await prisma.salon_apartado.update({
            where:{id},
            data: {
                actividad: actividad || '',
                hora_llegada: hora_llegada ? timeISO(hora_llegada) : null,
                alumno : alumno|| null,
                hora_salida: hora_salida ? timeISO(hora_salida) : null
            }
        })

        return res.status(200).json({msg:'Registro guardado'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error al insertar registro'})
    }

    

}

const registrarNoAsistencia = async(req,res) =>{
    const id = parseInt(req.params.id)

    if(isNaN(id)){
        return res.status(400).json({
            msg: 'Id inválido'
        })
    }

    try {
        const existe = await prisma.salon_apartado.findUnique({
            where:{id}
        })

        if(!existe){
            return res.status(400).json({
                msg: 'Apartado no encontrado'
            })
        }

        await prisma.salon_apartado.update({
            where:{id},
            data:{
                actividad: 'SIN ASISTENCIA',
                hora_llegada: timeISO('24:00'),
                hora_salida: timeISO('24:00'),
                alumno: 0
            }
        })

        return res.status(200).json({ msg: 'Registro actualizado'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error interno al insertar'
        })
    }
}

export{
    getSalonesApartado,
    getSalonesApartadoFecha,
    crearSalonesApartado,
    eliminarApartado,
    registrarSalonApartado,
    registrarNoAsistencia
}