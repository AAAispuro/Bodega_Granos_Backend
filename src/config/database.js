 const { Sequelize } = require("sequelize");

 const datosConexion = {
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    dialect: "mssql",
    dialectOptions: {
        options:{
            trustServerCertificate: true,
            trustedConnection: false
        }
    }
 }

const db = new Sequelize(datosConexion)

module.exports = db;