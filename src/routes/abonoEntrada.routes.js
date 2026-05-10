const {Router} = require("express")

const routerAbonoEntrada = Router()
const verificarToken = require("../middleware/authMiddleware")

const {ingresarAbonoEntrada, consultarAbonoEntrada, consultarSaldoEntrada} = require("../controllers/abonoEntrada.controller")

routerAbonoEntrada.post("/api/entradas/abonos", verificarToken, ingresarAbonoEntrada)
routerAbonoEntrada.get("/api/entradas/abonos", verificarToken, consultarAbonoEntrada)
routerAbonoEntrada.get("/api/entradas/abonos/:idEntrada/saldo", verificarToken, consultarSaldoEntrada)

module.exports = routerAbonoEntrada