const AbonoEntrada = require("../models/AbonoEntrada")
const EntradaCamion = require("../models/EntradaCamion")

async function ingresarAbonoEntrada(req, res) {
    try{
        const ingresarAbonoEntrada = await AbonoEntrada.create(req.body)
        res.json(ingresarAbonoEntrada)

    } catch (error){
        console.log(error)
        res.json({mensaje: error.message})
    }
}

async function consultarAbonoEntrada(req, res){
    try{
        const filtrosAbonoEntrada =  {}

        if(req.query.fecha_abono){
            filtrosAbonoEntrada.fecha_abono = req.query.fecha_abono
        }
        if(req.query.id_entrada){
            filtrosAbonoEntrada.id_entrada = req.query.id_entrada
        }

        const consultarAbonoEntrada = await AbonoEntrada.findAll({where: filtrosAbonoEntrada, include: EntradaCamion})
        res.json(consultarAbonoEntrada)

    } catch (error){
        console.log(error)
        res.json({mensaje: error.message})
    }
}

async function consultarSaldoEntrada(req, res){
    try{
        const buscarIdEntrada = await EntradaCamion.findByPk(req.params.idEntrada)
        const abonosEntrada = await AbonoEntrada.findAll({where:{id_entrada: req.params.idEntrada}})

        let totalAbonadoEntrada = 0
        

        for (let i = 0; i < abonosEntrada.length; i ++ ){
            totalAbonadoEntrada += abonosEntrada[i].monto_abono
        }

        const importePago = buscarIdEntrada.importe_pago
        const saldoRestanteEntrada =  importePago - totalAbonadoEntrada

        res.json({
            importe_pago: importePago,
            total_abonado: totalAbonadoEntrada,
            saldo_restante: saldoRestanteEntrada
        })

    } catch (error){
        console.log(error)
        res.json({mensaje: error.message})
    }
}

module.exports = {ingresarAbonoEntrada, consultarAbonoEntrada, consultarSaldoEntrada}