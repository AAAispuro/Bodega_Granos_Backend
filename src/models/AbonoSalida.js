const {DataTypes} = require("sequelize");
const db = require("../config/database");

const AbonoSalida = db.define("abonos_salidas", {
    id_abono_salida: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    id_salida: {
        type: DataTypes.UUID
    },
    fecha_abono: {
        type: DataTypes.DATE,
    },
    monto_abono: {
        type: DataTypes.DECIMAL(18,2),
        allowNull: false
    }
},
{
    timestamps: false,
    freezeTableName: true 
})

module.exports = AbonoSalida