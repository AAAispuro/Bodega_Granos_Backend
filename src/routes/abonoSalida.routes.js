const {Router} = require("express")

const routerAbonoSalida = Router()
const verificarToken = require("../middleware/authMiddleware")

const {consultarAbonoSalida, ingresarAbonoSalida, consultarSaldoSalida} = require("../controllers/abonoSalida.controller")

routerAbonoSalida.get("/api/salidas/abonos", verificarToken, consultarAbonoSalida)
routerAbonoSalida.post("/api/salidas/abonos", verificarToken, ingresarAbonoSalida)
routerAbonoSalida.get("/api/salidas/abonos/:idSalida/saldo", verificarToken,  consultarSaldoSalida)

module.exports = routerAbonoSalida