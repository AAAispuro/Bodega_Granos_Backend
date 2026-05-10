const {DataTypes} = require("sequelize");
const db = require("../config/database");

const SalidaCamion = db.define("salidas_camiones",{
    id_salida: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    id_tercero: {
        type: DataTypes.UUID,
    },
    numero_boleta_salida: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    fecha_salida: {
        type: DataTypes.DATE
    },
    tipo_grano: {
        type: DataTypes.STRING,
        allowNull: false
    },
    peso_kilo: {
        type: DataTypes.DECIMAL(12,2),
        allowNull: false
    },
    precio_kilo: {
        type: DataTypes.DECIMAL(18,2),
        allowNull: false
    },
    importe_pago:
    {
        type: DataTypes.DECIMAL(31,4)
    },
    operacion:{
        type: DataTypes.INTEGER,
        unique: true
    }
},
{
    timestamps: false, 
    freezeTableName: true 
})

module.exports = SalidaCamion