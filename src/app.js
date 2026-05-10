
const express = require("express");
const cors = require("cors")
const routerTercero = require("./routes/tercero.routes")
const routerEntradaCamion = require("./routes/entradaCamion.routes")
const routerSalidaCamion = require("./routes/salidaCamion.routes");
const routerAbonoEntrada = require("./routes/abonoEntrada.routes");
const routerAbonoSalida = require("./routes/abonoSalida.routes")
const routerUsuario = require("./routes/usuario.routes")
const app = express();

app.use(express.json());

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5000",
    credentials: true
}))

app.use(cors())
app.use(routerTercero)
app.use(routerEntradaCamion)
app.use(routerSalidaCamion)
app.use(routerAbonoEntrada)
app.use(routerAbonoSalida)
app.use(routerUsuario)

module.exports = app;

