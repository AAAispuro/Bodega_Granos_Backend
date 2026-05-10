const {DataTypes} = require("sequelize")

const db = require("../config/database")

// db.define("nombre", { columnas }, { opciones }) MODELO

const Tercero = db.define("terceros",{
    id_tercero: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    nombre:{
        type: DataTypes.STRING,
        allowNull: false
    },
    tipo:{
        type: DataTypes.STRING,
        allowNull:false
    },
    activo:{
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
    
},
{
    timestamps: false, /* para decirle a sequelize que no tiene las columnas que crea por defecto ()
       createdAt (fecha de creación) y updatedAt (fecha de última modificación)*/
    freezeTableName: true // indica "usa el nombre exacto que te di, no lo cambies"
})

module.exports = Tercero

