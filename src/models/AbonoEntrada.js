const {DataTypes} = require("sequelize")

const db = require("../config/database")

// db.define("nombre", { columnas }, { opciones }) MODELO

const AbonoEntrada = db.define("abonos_entradas",
{
    id_abono_entrada:{
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
        id_entrada:{
        type: DataTypes.UUID
    },
    fecha_abono:{
        type: DataTypes.DATE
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

module.exports = AbonoEntrada


