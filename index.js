import express from 'express'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import cors from 'cors'
//Import rutas
import profesoresRoutes from './routes/profesoresRoutes.js'
import salonesRoutes from './routes/salonesRoutes.js'
import materiasRoutes from './routes/materiasRoutes.js'
import horariosRoutes from './routes/horariosRoutes.js'
import clasesProgramadasRoutes from './routes/clasesProgramadasRoutes.js'
import salonesApartadosRoutes from './routes/salonesApartadosRoutes.js'
import claseRegistroRoutes from './routes/claseRegistroRoutes.js'
import historicoRoutes from './routes/historicoRoutes.js'
import authRoutes from './routes/authRoutes.js'
import reportesRoutes from './routes/reportesRoutes.js'
import tareaRoutes from './routes/tareaRoutes.js'

//Leer variables de entorno
dotenv.config()

//Configurar app
const app = express()

//configuracion de cors
const whitelist = [process.env.FRONT_END, undefined]

const corsOptions = {
    origin: function(origin, callback){
        if(whitelist.includes(origin)){
            callback(null, true)
        }else{
            callback(new Error('No permitido por CORS'))
        }
    },
    credentials: true //permite cookies
}

app.use(cors(corsOptions))

//leer datos mediante el body(json) y cookie-parser
app.use(express.json())
app.use(cookieParser())


//Rutas
app.use('/api/profesores', profesoresRoutes)
app.use('/api/salones', salonesRoutes)
app.use('/api/materias',materiasRoutes)
app.use('/api/horarios',horariosRoutes)
app.use('/api/clasesProgramadas',clasesProgramadasRoutes)
app.use('/api/salonesApartados', salonesApartadosRoutes)
app.use('/api/clasesRegistros',claseRegistroRoutes)
app.use('/api/historico', historicoRoutes)
app.use('/api/reportes', reportesRoutes)
app.use('/api/tareas', tareaRoutes)
//AUTH
app.use('/api/auth', authRoutes)



//Definir puerto
const PORT = process.env.PORT || 4000

//Arrancar app
app.listen(PORT, ()=>{
    console.log('el servidor se esta ejectuando en el puerto:',PORT)
})