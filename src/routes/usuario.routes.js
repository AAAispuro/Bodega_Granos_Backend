const {Router} = require("express")

const routerUsuario = Router()
const verificarToken = require("../middleware/authMiddleware")

const {registrarUsuario, login, consultarUsuario, desactivarUsuario, activarUsuario, actualizarUsuario} = require("../controllers/usuario.controller")

routerUsuario.post("/api/usuarios/registrar", registrarUsuario)
routerUsuario.post("/api/usuarios/login", login)
routerUsuario.get("/api/usuarios/consultar", verificarToken, consultarUsuario)
routerUsuario.put("/api/usuarios/:idUsuario/desactivar", verificarToken, desactivarUsuario)
routerUsuario.put("/api/usuarios/:idUsuario/activar", verificarToken, activarUsuario)
routerUsuario.put("/api/usuarios/:idUsuario/actualizar", verificarToken, actualizarUsuario)

module.exports = routerUsuario