import prisma from "../lib/prisma.js";
import { dateISO } from "../helpers/dateISO.js";

const getReportes = async(req,res)=>{
    try {
    
            const {fechaInicio, fechaFin}= req.query
    
            if(req.query.fechaInicio.value === null || req.query.fechaFin.value === null){
                return res.status(400).json({ msg:'Se debe proporcionar 2 rangos de fecha'})
            }
    
            const where = {
                AND:[
                    {
                        fecha: { gte: dateISO(fechaInicio) }
                    },
                    {
                        fecha: { lte : dateISO(fechaFin) }
                    }
                ]
            }

            const [historico, apartados] = await Promise.all([
                prisma.historico.findMany({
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
                    where,
                    orderBy:{
                        fecha:'asc'
                    }
                }),
                prisma.salon_apartado.findMany({
                    select:{
                        fecha:true,
                        hora_llegada:true,
                        hora_salida:true,
                        actividad:true,
                        alumno:true,
                        materia:{
                            select:{
                                nombre:true,
                                alumnos_inscritos:true
                            }
                        },
                        profesor:{
                            select:{
                                nombre:true,
                                paterno:true,
                                materno:true
                            }
                        },
                        salon:{
                            select:{
                                nombre:true
                            }
                        },
                        horario:{
                            select:{
                                hora_entrada:true,
                                hora_salida:true
                            }
                        }
                    },
                    where,
                    orderBy:{
                        fecha:'asc'
                    }
                })
            ])
    
            return res.status(200).json({historico,apartados})
    
        } catch (error) {
            console.log(error)
            return res.status(500).json({msg:'Error al buscar registros'})
        }
}

export{
    getReportes
}