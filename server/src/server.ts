import express from 'express'
import db from './config/db'
import colors from 'colors'
import swaggerUi from 'swagger-ui-express'
import router from './router'
import swaggerSpec from './config/swagger'
import cors, { CorsOptions } from 'cors'
import morgan from 'morgan'


export const connectDB = async () => {
    try {
        await db.authenticate()
        db.sync()
        // console.log(colors.magenta.bold("Conexión exitosa a la BD"))
    } catch (error) {
        console.log(error)
        console.log(colors.red.bold("Hubo un error al conectar a la BD"))
    }
}

connectDB()

const app = express();

// permitir conexiones
const corsOptions: CorsOptions = {
    origin: function (origin, callback) {

        // Permite Postman, Insomnia, Supertest, backend-to-backend
        if (!origin) {
            return callback(null, true);
        }

        // Permite tu frontend
        if (origin === process.env.FRONTEND_URL) {
            return callback(null, true);
        }

        // Bloquea navegadores no autorizados
        return callback(new Error("Error de CORS"), false);
    }
}

app.use(cors(corsOptions))

app.use(express.json());

app.use(morgan('dev'))

app.use('/api/products', router)
app.use('/api', router)

// Docs
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))


export default app