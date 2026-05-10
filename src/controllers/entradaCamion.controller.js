const EntradaCamion = require("../models/EntradaCamion")
const Tercero = require("../models/Tercero")
const { Op } = require("sequelize")
const db = require("../config/database")

async function consultarEntradaCamion(req, res){
    try{
        const filtrosEntrada = {}
        const busqueda = req.query.busqueda
        const pagina = parseInt(req.query.pagina) || 1
        const limite = 10
        const offset = (pagina - 1) * limite

        if(busqueda){
            filtrosEntrada[Op.or] = [
                { nombre_chofer: { [Op.like]: `%${busqueda}%` } }, 
                { tipo_grano: { [Op.like]: `%${busqueda}%`}},
                { '$tercero.nombre$': { [Op.like]: `%${busqueda}%` }},
                db.where(db.fn("CONVERT", db.literal("VARCHAR"), db.col("fecha_entrada"), 103), {[Op.like]: `%${busqueda}%`})
            ]
        }

        if(req.query.numero_boleta_entrada){
            filtrosEntrada.numero_boleta_entrada = req.query.numero_boleta_entrada
        }
        if (req.query.fecha_entrada){
            filtrosEntrada[Op.and] = db.where(db.fn("CONVERT", db.literal("DATE"), db.col("fecha_entrada")), req.query.fecha_entrada)
        }
        if (req.query.id_tercero){
            filtrosEntrada.id_tercero = req.query.id_tercero
        }

        const consultarEntrada = await EntradaCamion.findAndCountAll({
            where: filtrosEntrada, 
            include: Tercero, 
            order:[["numero_boleta_entrada", "DESC"]],
            limit: limite,
            offset: offset
        })

        res.json({
            registros: consultarEntrada.rows,
            total: consultarEntrada.count,
            totalPaginas: Math.ceil(consultarEntrada.count / limite),
            paginaActual: pagina
        })

    } catch(error){
        console.log(error)
        res.status(500).json({mensaje: error.message})
    }
}

async function registrarEntradaCamion(req, res){
    try{
        const registrarEntrada = await EntradaCamion.create(req.body)
        res.json(registrarEntrada)
    } catch (error){
        console.log(error)
        res.status(500).json({mensaje: error.message})
    }
}

module.exports = {consultarEntradaCamion, registrarEntradaCamion}
