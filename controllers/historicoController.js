import prisma from "../lib/prisma.js"
import { toTimeOnlyDate } from "../helpers/dateUtils.js"
import { timeISO } from "../helpers/timeISO.js"

const getHistorico = async(req,res) =>{
    try {
        const historico = await prisma.historico.findMany({
            select:{
                fecha:true,
                actividad:true,
                alumnos_asistencia:true,
                hora_llegada:true,
                hora_salida:true,
                clase_programada:{
                    select:{
                        dia_semana:true, 
                        horario:{
                            select:{hora_entrada:true, hora_salida:true}
                        },
                        salon:{
                            select:{nombre:true}
                        },
                        materia:{
                            select:{nombre:true, alumnos_inscritos:true}
                        },
                        profesor:{
                            select:{nombre:true, paterno:true, materno:true}
                        }
                    }
                }
            }
        })
        
        return res.status(201).json(historico)

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al obtener historico'})
    }
}

const archivar = async(req,res) =>{
    try {
        
        const registros = await prisma.clase_registro.findMany({
            select:{
                clase_programada_id: true,
                fecha:true,
                hora_llegada:true,
                hora_salida:true,
                actividad:true,
                asistencia: true
            },
            where:{
                actividad:{
                    not: null
                },
                AND:{
                    asistencia:{
                        not: null
                    }
                }
            }
        })

        //Mapear los datos al formato historico
        const historicoData = registros.map(registro=> ({
            clase_programada_id: registro.clase_programada_id,
            fecha: new Date(registro.fecha),
            hora_llegada: toTimeOnlyDate(registro.hora_llegada),
            hora_salida: toTimeOnlyDate(registro.hora_salida),
            actividad: registro.actividad,
            alumnos_asistencia: registro.asistencia
        }))

        await prisma.historico.createMany({
            data: historicoData
        })

        await prisma.clase_registro.updateMany({
            data:{
                fecha:null,
                hora_llegada:null,
                hora_salida:null,
                actividad:null,
                asistencia:null
            }
        })

        return res.status(201).json({msg:'Registros achivados'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al archivar registros'})
    }
}

const getHistoricoFiltros = async(req,res) =>{
    try {

        const {desde, hasta, fecha}= req.query

        if(req.query.desde.value === null || req.query.hasta.value === null){
            return res.status(400).json({ msg:'Se debe proporcionar los parametros de inicio y fin'})
        }

        const where = {
            clase_programada:{
                    horario:{
                        hora_entrada: { gte: timeISO(desde)},
                        hora_salida:{ lte : timeISO(hasta) }
                    }
                }
        }

        if(fecha && !isNaN(Date.parse(fecha)) ){
            const fechaBusqueda = new Date(fecha)
            where.fecha = fechaBusqueda 
        }

        const registros = await prisma.historico.findMany({
            select:{
                fecha:true,
                hora_llegada:true,
                hora_salida:true,
                actividad:true,
                alumnos_asistencia:true,
                clase_programada:{
                    select:{ 
                        dia_semana:true,
                        horario:{
                            select:{hora_entrada:true,hora_salida:true}
                        },
                        salon:{
                            select:{nombre:true}
                        },
                        materia:{
                            select:{nombre:true, alumnos_inscritos: true}
                        },
                        profesor:{
                            select:{nombre:true,paterno:true,materno:true}
                        }
                    }
                }
            },
            where
        })

        return res.status(200).json(registros)

    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al buscar en el historico'})
    }
}

export{
    getHistorico,
    archivar,
    getHistoricoFiltros
}