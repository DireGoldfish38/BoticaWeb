import express from 'express' 
import cors from 'cors'
import 'dotenv/config'
import router from './router'
import { connectDB } from './config/db'
import { corsConfig } from './config/cors'
import productoRoutes from "./routes/producto.routes";
import authRoutes from './routes/authRoutes.js';



connectDB()

const app = express()

// Cors
app.use(cors(corsConfig))

// Leer datos de formularios
app.use(express.json())

app.use('/', router)

app.use("/api/productos", productoRoutes);
app.use('/api/auth', authRoutes);
export default app