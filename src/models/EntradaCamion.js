const {DataTypes} = require("sequelize")

const db = require("../config/database")

// db.define("nombre", { columnas }, { opciones }) MODELO

const EntradaCamion = db.define("entradas_camiones",
{
    id_entrada: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
    },
    id_tercero: {
        type: DataTypes.UUID
    },
    numero_boleta_entrada: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    fecha_entrada: {
        type: DataTypes.DATE
    },
    tipo_grano: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    nombre_chofer: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    peso_bruto_kilo: {
        type: DataTypes.DECIMAL(12,2),
        allowNull: false
    },
    tara: {
        type: DataTypes.DECIMAL(12,2),
        allowNull: false
    },
    desecho_kilo: 
    {
        type: DataTypes.DECIMAL(12,2),
        defaultValue: 0
    },
    peso_neto: 
    {
        type:DataTypes.DECIMAL(14,2),
    },
    precio_kilo: {
        type: DataTypes.DECIMAL(18,2),
        allowNull: false
    },
    importe_pago: 
    {
        type: DataTypes.DECIMAL(33,4)
    }
},
{
    timestamps: false,
    freezeTableName: true
})

module.exports = EntradaCamion
