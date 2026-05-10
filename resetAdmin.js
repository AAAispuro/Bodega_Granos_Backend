// resetAdmin.js
require("dotenv").config()
const {Usuario} = require("./src/models")
const bcrypt = require("bcrypt")
const db = require("./src/config/database")


async function resetAdmin(){

    await db.authenticate()
    const hash = await bcrypt.hash("admin123", 10)

    await Usuario.update(
        { contrasena: hash, nombre_usuario: "admin" },
        { where: { rol: "ADMIN" } }
    )
    console.log("Usuario reseteado a: admin / Contraseña: admin123")
    process.exit()
}

resetAdmin()

// se ejecuta con node resetAdmin.js