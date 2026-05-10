const EntradaCamion = require("./EntradaCamion")
const SalidaCamion = require("./SalidaCamion")
const Tercero = require("./Tercero")
const AbonoEntrada = require("./AbonoEntrada")
const AbonoSalida = require("./AbonoSalida")
const Usuario = require("./Usuario")

Tercero.hasMany(EntradaCamion, {foreignKey: "id_tercero"})
Tercero.hasMany(SalidaCamion, {foreignKey: "id_tercero"})
EntradaCamion.belongsTo(Tercero, { foreignKey: "id_tercero"})
SalidaCamion.belongsTo(Tercero, { foreignKey: "id_tercero"})

EntradaCamion.hasMany(AbonoEntrada, {foreignKey: "id_entrada"})
AbonoEntrada.belongsTo(EntradaCamion, {foreignKey: "id_entrada"})

SalidaCamion.hasMany(AbonoSalida, {foreignKey: "id_salida"})
AbonoSalida.belongsTo(SalidaCamion, {foreignKey: "id_salida"})

module.exports = {Tercero, EntradaCamion, SalidaCamion, AbonoEntrada, AbonoSalida, Usuario}