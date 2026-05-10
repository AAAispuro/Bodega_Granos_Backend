require("dotenv").config();
require("./src/models")

const app = require("./src/app")
const db = require("./src/config/database")

const puerto = process.env.PORT || 5000;


function mensajePuerto(){
    console.log("Escuchando desde el puerto ", puerto)
}

async function autenticacion(){
    // conectar servidor
    await db.authenticate() // método para probar la conexión a la base de datos
    
    // crear tablas si no existen
    await db.sync({ alter: true })
    console.log("Tablas sincronizadas")

    // encender servidor
    app.listen(puerto, mensajePuerto)
}

autenticacion();