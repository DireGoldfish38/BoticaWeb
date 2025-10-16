import colors from 'colors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import server from './server';

// Cargar las variables del archivo .env
dotenv.config();

const port = process.env.PORT || 5000;
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mi_base';

// Conectar a MongoDB antes de levantar el servidor
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log(colors.green.bold('✅ Conectado a MongoDB correctamente'));
    
    // Una vez conectados a MongoDB, arrancamos el servidor Express
    server.listen(port, () => {
      console.log(colors.blue.bold(`Servidor funcionando en el puerto: ${port}`));
    });
  })
  .catch((error) => {
    console.error(colors.red.bold('❌ Error al conectar con MongoDB:'), error.message);
  });


  