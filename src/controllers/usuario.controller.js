const Usuario = require("../models/Usuario")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

async function registrarUsuario(req, res){

    
    try {

        const { nombre, apellido, nombre_usuario, contrasena, telefono, rol } = req.body
        
        const hash = await bcrypt.hash(contrasena, 10) // encriptar contraseña

        const registrarNuevoUsuario = await Usuario.create({
            nombre,
            apellido,
            nombre_usuario,
            contrasena: hash,
            telefono,
            rol
        })
        res.json(registrarNuevoUsuario)

    } catch (error){
        console.log(error)
        res.json({ mensaje: error.message })
    }
}

async function login(req, res) {
    try {

        const { nombre_usuario, contrasena } = req.body

        const buscarUsuario = await Usuario.findOne({
            where: { nombre_usuario : nombre_usuario}
        })

        if(buscarUsuario == null){
            return res.status(400).json({ mensaje: "Este usuario no existe."})
        }
        if (!buscarUsuario.activo) {
            return res.status(400).json({ mensaje: "Usuario desactivado" })
        }

        const contrasenaCorrecta = await bcrypt.compare(contrasena, buscarUsuario.contrasena)

        if (contrasenaCorrecta == false) {
            return res.status(400).json({ mensaje: "Contraseña incorrecta"})
        }

        const token = jwt.sign(
            { 
                id_usuario: buscarUsuario.id_usuario, 
                rol: buscarUsuario.rol,
                nombre: buscarUsuario.nombre,
                apellido: buscarUsuario.apellido
            },
            process.env.JWT_SECRET,
            { expiresIn: "8h" }
        )

        res.json(token)

        
    } catch (error){
        console.log(error)
        res.json({ mensaje: error.message })
    }
}

async function consultarUsuario(req, res) {
    try {
        const consultarDatosUsuario = await Usuario.findAll({
            //where: {activo: true}, 
            attributes: { exclude: ["contrasena"] }, 
            raw:true
        })
        res.json(consultarDatosUsuario)
    } catch (error){
        console.log(error)
        res.status(500).json({ mensaje: error.message })
    }
    
}

async function desactivarUsuario (req, res) {
    try {
        const desactivarDatosUsuario  = await Usuario.update({activo: false}, {where: {id_usuario: req.params.idUsuario}})
        res.json(desactivarDatosUsuario)
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: error.message })       
    }
}

async function activarUsuario (req, res) {
    try {
        const activarDatosUsuario  = await Usuario.update({activo: true}, {where: {id_usuario: req.params.idUsuario}})
        res.json(activarDatosUsuario)
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: error.message })       
    }
}

async function actualizarUsuario(req, res) {
    try{
        
        // Si la contraseña viene vacía, la eliminamos del body
        if (!req.body.contrasena) {
            delete req.body.contrasena
        } else {
            req.body.contrasena = await bcrypt.hash(req.body.contrasena, 10)
        }
        
        const actualizarDatosUsuario = await Usuario.update(req.body, {where: {id_usuario: req.params.idUsuario}})
        res.json(actualizarDatosUsuario)

    } catch (error){
        console.log(error)
        res.status(500).json({ mensaje: error.message })  
    }
}

module.exports = {registrarUsuario, login, consultarUsuario, activarUsuario, desactivarUsuario, actualizarUsuario}
