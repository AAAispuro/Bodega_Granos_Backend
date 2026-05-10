const SalidaCamion = require("../models/SalidaCamion")
const Tercero = require("../models/Tercero")
const { Op } = require("sequelize")
const db = require("../config/database")

async function consultarSalidaCamion(req, res) {
    try {

        const filtrosSalida ={}
        const busqueda = req.query.busqueda
        const pagina = parseInt(req.query.pagina) || 1
        const limite = 10
        const offset = (pagina - 1) * limite
        
        if(busqueda){
            filtrosSalida[Op.or] = [
    
                { tipo_grano: {[Op.like]: `%${busqueda}%`} },
                { '$tercero.nombre$': { [Op.like]: `%${busqueda}%` } },
                db.where(db.fn("CONVERT", db.literal("VARCHAR"), db.col("fecha_salida"), 103), { [Op.like]: `%${busqueda}%` }
            
            )]
        }

        if(req.query.numero_boleta_salida){
            filtrosSalida.numero_boleta_salida = req.query.numero_boleta_salida
        }    
        if(req.query.fecha_salida){
            filtrosSalida[Op.and] = db.where(db.fn("CONVERT", db.literal("DATE"), db.col("fecha_salida")),
            req.query.fecha_salida)
        }               
        if(req.query.id_tercero){
            filtrosSalida.id_tercero = req.query.id_tercero
        }    
    
        const consultarSalida = await SalidaCamion.findAndCountAll({
            where: filtrosSalida, 
            include: Tercero, 
            order: [["numero_boleta_salida", "DESC"]],
            limit: limite,
            offset: offset
        })
        res.json({
            registros: consultarSalida.rows,
            total: consultarSalida.count,
            totalPaginas: Math.ceil(consultarSalida.count / limite),
            paginaActual: pagina
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: error.message })
    }
}

async function registrarSalidaCamion(req, res) {
    try {
        const registrarSalida = await SalidaCamion.create(req.body)
        res.json(registrarSalida)

    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: error.message })
    }
}

async function actualizarOperacionSalida(req, res) {
    try {
        const { id_salida } = req.params
        const { operacion } = req.body

        const operacionExistente = await SalidaCamion.findOne({ 
            where: { operacion: operacion } 
        })

        if(operacionExistente) {
            return res.status(400).json({ mensaje: "Ese número de operación ya está registrado" })
        }

        await SalidaCamion.update(
            { operacion: operacion },
            { where: { id_salida: id_salida } }
        )

        res.json({ mensaje: "Operación actualizada correctamente" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: error.message })
    }
}


module.exports = {consultarSalidaCamion, registrarSalidaCamion, actualizarOperacionSalida}