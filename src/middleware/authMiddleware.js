const jwt = require("jsonwebtoken")

function verificarToken (req, res, next) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({ mensaje: "No autorizado" })
    } 

    const token = authHeader.split(" ")[1]

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = payload
        next()
        
    } catch (error) {
        return res.status(401).json({ mensaje: "Token inválido" })
    }
}

module.exports = verificarToken