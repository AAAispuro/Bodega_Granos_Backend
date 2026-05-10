const {Router} = require("express")

const routerSalidaCamion = Router()
const verificarToken = require("../middleware/authMiddleware")

const {registrarSalidaCamion, consultarSalidaCamion, actualizarOperacionSalida} = require("../controllers/salidaCamion.controller")


routerSalidaCamion.get("/api/salidas", verificarToken,  consultarSalidaCamion)
routerSalidaCamion.post("/api/salidas", verificarToken,  registrarSalidaCamion)
routerSalidaCamion.put("/api/salidas/:id_salida", verificarToken,  actualizarOperacionSalida)

module.exports = routerSalidaCamion