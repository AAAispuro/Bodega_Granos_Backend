
const {Router} = require("express")

const routerTercero = Router()
const verificarToken = require("../middleware/authMiddleware")

const {consultarDatosTerceros, 
    insertarDatosTerceros, 
    actualizarDatosTerceros,
    desactivarTercero, 
    activarTercero} = require("../controllers/tercero.controller")

routerTercero.get("/api/terceros", verificarToken, consultarDatosTerceros)
routerTercero.post("/api/terceros", verificarToken, insertarDatosTerceros)
routerTercero.put("/api/terceros/:idTercero/actualizar", verificarToken, actualizarDatosTerceros)
routerTercero.put("/api/terceros/:idTercero/activar", verificarToken, activarTercero)
routerTercero.put("/api/terceros/:idTercero/desactivar", verificarToken, desactivarTercero)


module.exports = routerTercero