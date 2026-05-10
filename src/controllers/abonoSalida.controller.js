const AbonoSalida = require("../models/AbonoSalida")
const SalidaCamion = require("../models/SalidaCamion")

async function consultarAbonoSalida(req, res) {
    try {

        const filtrosAbonoSalida = {}
        
        if(req.query.id_salida){
            filtrosAbonoSalida.id_salida = req.query.id_salida
        }    
        if(req.query.fecha_abono){
            filtrosAbonoSalida.fecha_abono = req.query.fecha_abono
        }
        
        const consultarAbonoSalida = await AbonoSalida.findAll({where:filtrosAbonoSalida, include: SalidaCamion})
        res.json(consultarAbonoSalida)
        
    } catch(error){
        
        console.log(error)
        res.json({mensaje: error.message})
    
    }
}

async function ingresarAbonoSalida(req, res) {
    try {

        const ingresarAbonoSalida = await AbonoSalida.create(req.body)
        res.json(ingresarAbonoSalida)
        
    } catch(error){
        
        console.log(error)
        res.json({mensaje: error.message})
    
    }
}

async function consultarSaldoSalida(req, res) {
    try {
        
        const buscarIdSalida = await SalidaCamion.findByPk(req.params.idSalida)
        const abonosSalida = await AbonoSalida.findAll({where: {id_salida: req.params.idSalida}})
        
        let totalAbonadoSalida = 0;

        for (let i = 0; i < abonosSalida.length; i ++){
            totalAbonadoSalida += abonosSalida[i].monto_abono
        }

        const importePago = buscarIdSalida.importe_pago
        const saldoRestanteSalida = importePago - totalAbonadoSalida

        res.json({
            importe_pago: importePago, 
            total_abonado: totalAbonadoSalida, 
            saldo_restante: saldoRestanteSalida
        })

    } catch (error) {
        
        console.log(error)
        res.json({mensaje: error.message})
    }
}


module.exports = {consultarAbonoSalida, ingresarAbonoSalida, consultarSaldoSalida}