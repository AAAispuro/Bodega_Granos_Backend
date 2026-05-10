const {Router} = require("express")

const routerEntradaCamion = Router()
const verificarToken = require("../middleware/authMiddleware")

const {consultarEntradaCamion, registrarEntradaCamion} = require("../controllers/entradaCamion.controller")

routerEntradaCamion.get("/api/entradas", verificarToken, consultarEntradaCamion)
routerEntradaCamion.post("/api/entradas", verificarToken,  registrarEntradaCamion)

module.exports = routerEntradaCamion