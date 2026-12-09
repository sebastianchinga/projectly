import express from 'express'
import morgan from 'morgan';
import cors, { type CorsOptions } from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';
import routerProjects from './routers/projectsRoutes';
import routerUsers from './routers/usersRoutes';

dotenv.config()

const app = express();

connectDB()

app.use(express.json())

const corsConfig: CorsOptions = {
    origin: (origin, callback) => {
        if (origin === process.env.URL_FRONTEND) {
            callback(null, true)
        } else {
            callback(new Error('Hay un error de CORS'))
        }
    }
}

app.use(cors(corsConfig))

app.use(morgan('dev'))

app.use('/api/users', routerUsers)
app.use('/api/projects', routerProjects)

export default app