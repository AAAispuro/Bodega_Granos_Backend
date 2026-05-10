const Tercero = require("../models/Tercero")

async function consultarDatosTerceros(req, res){
    try {
        const filtrosDatosTercero = {}
        
        if(req.query.tipo){
            filtrosDatosTercero.tipo = req.query.tipo
        }

        if(req.query.activo){
            filtrosDatosTercero.activo = req.query.activo === "true" ? 1 : 0
        }
  
        const consultarTercero = await Tercero.findAll({
            where: filtrosDatosTercero, 
            raw:true
        })
        res.json(consultarTercero)

    } catch (error) {
        console.log(error)
        res.status(500).json({ mensaje: error.message })
    }   

}

async function insertarDatosTerceros(req, res){

    try{
        const insertarTercero = await Tercero.create(req.body)
        res.json(insertarTercero)
    } catch (error){
        console.log(error)
        res.status(500).json({ mensaje: error.message })   
    }
}

async function actualizarDatosTerceros(req, res){
    try{
        const actualizarTercero = await Tercero.update(req.body, {where: {id_tercero: req.params.idTercero}})
        res.json(actualizarTercero)
    } catch (error){
        console.log(error)
        res.status(500).json({ mensaje: error.message })  
    }

}

async function desactivarTercero (req, res){
    try{
        const desactivarDatosTercero = await Tercero.update({activo: false}, {where: {id_tercero: req.params.idTercero}})
        res.json(desactivarDatosTercero)
    } catch (error){
        console.log(error)
        res.status(500).json({ mensaje: error.message })        
    }

}
async function activarTercero (req, res){
    try{
        const activarDatosTercero = await Tercero.update({activo: true}, {where: {id_tercero: req.params.idTercero}})
        res.json(activarDatosTercero)
    } catch (error){
        console.log(error)
        res.status(500).json({ mensaje: error.message })        
    }

}

module.exports = {consultarDatosTerceros, insertarDatosTerceros, actualizarDatosTerceros, desactivarTercero, activarTercero}
