import prisma from "../lib/prisma.js"
import { dateISO } from "../helpers/dateISO.js"
import { timeISO } from "../helpers/timeISO.js"
import { registroUpdateSchema } from "../validators/registrosValidator.js"

const getClasesRegistro = async(req,res) =>{
    try {
        const clases = await prisma.clase_registro.findMany({
            select:{
                id:true,
                fecha:true,
                hora_llegada:true,
                hora_salida:true,
                actividad:true,
                asistencia:true,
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
            },
            orderBy:[
                {
                    clase_programada:{
                        dia_semana: 'asc'
                    }
                },
                {
                    clase_programada:{
                        horario:{
                            hora_entrada: 'asc'
                        }
                    }
                },
                {
                    clase_programada:{
                        horario:{
                            hora_salida: 'asc'
                        }
                    }
                },
                {
                    clase_programada:{
                        salon:{
                            nombre: 'asc'
                        }
                    }
                }
            ]
        })
        return res.status(201).json(clases)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:'Error al obtener registros'})
    }
}

const getClaseRegistroDia = async(req,res)=>{
    
    const dia = parseInt(req.query.dia)
    
    if(isNaN(dia)|| dia>6 || dia<1){
        return res.status(400).json({msg: 'Día inválido. Debe estar entre 1 y 6'})
    }
    
    try {
        const registros = await prisma.clase_registro.findMany({
            where:{
                clase_programada:{
                    dia_semana: dia
                }
            },
            select:{
                id:true,
                fecha:true,
                hora_llegada:true,
                hora_salida:true,
                actividad:true,
                asistencia:true,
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
        return res.status(200).json(registros)
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error al obtener registros de clase' })
    }

}

const crearClaseRegistro = async (req,res) =>{
    const clase_id = req.body.clase_programada_id

    if(isNaN(clase_id)){
        return res.status(400).json({msg: 'Id inválido'})
    }

    try {
        const existe = await prisma.clase_registro.findFirst({
            where:{
                clase_programada_id : clase_id
            }
        })

        if(existe){
            return res.status(400).json({msg: 'Esta materia ya esta registrada'})
        }

        await prisma.clase_registro.create({
            data: {
                clase_programada_id : clase_id
            }
        })

        return res.status(200).json({msg: 'Registro insertado'})

    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error al insertar clase registro' })
    }
}

const insertarRegistro = async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
        return res.status(400).json({ msg: 'Id inválido' });
    }

    try {

        const existe = await prisma.clase_registro.findUnique({
            where: { id }
        });

        if (!existe) {
            return res.status(404).json({ msg: 'Registro no encontrado' });
        }

        const { fecha, hora_llegada, hora_salida, actividad, asistencia } = req.body

        await prisma.clase_registro.update({
            where: { id },
            data: {
                fecha: fecha ? dateISO(fecha) : null,
                hora_llegada: hora_llegada ? timeISO(hora_llegada) : null,
                hora_salida: hora_salida ? timeISO(hora_salida) : null,
                actividad: actividad || '',
                asistencia: typeof asistencia === 'number' ? asistencia : null
            }
        });
        return res.status(200).json({ msg: 'Registro actualizado' });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error al actualizar registro' });
        
    }

}

const insertarNoAsistencia = async(req,res) =>{
    const id = parseInt(req.params.id,10)

    if(isNaN(id)){
        return res.status(400).json({
            msg:'Id inválido'
        })
    }

    const { fecha } = req.body

    try {

        const existe = await prisma.clase_registro.findUnique({
            where:{id}
        })

        if(!existe){
            return res.status(400).json({
                msg:'Este registro no existe'
            })
        }

        await prisma.clase_registro.update({
            where:{id},
            data:{
                fecha: dateISO(fecha),
                hora_llegada: timeISO('24:00'),
                hora_salida:timeISO('24:00'),
                asistencia:0,
                actividad:'SIN ASISTENCIA'
            }
        })

        return res.status(201).json({
            msg: 'Registro actualizado'
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: 'Error interno'
        })
    }
}

const eliminarClaseRegistro = async(req,res)=>{
    
    const id = parseInt(req.params.id,10)
    
    if(isNaN(id)){
        return res.status(400).json({msg: 'Id inválido'})
    }

    try {
       const existe = await prisma.clase_registro.findUnique({
        where:{id}
       }) 

       if(!existe){
            return res.status(400).json({msg: 'Registro no encontrado'})
        }

        await prisma.clase_registro.delete({
            where:{id}
        })

        return res.status(200).json({msg:'Registro eliminado'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error al eliminar registro' })     
    }

}

export{
    getClasesRegistro,
    getClaseRegistroDia,
    crearClaseRegistro,
    insertarRegistro,
    insertarNoAsistencia,
    eliminarClaseRegistro
}