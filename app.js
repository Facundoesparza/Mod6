const express = require("express");
const path = require("path");
const morgan = require("morgan");
const cors = require("cors");

const app = express();


app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));



app.use(express.static(path.join(__dirname, "public")));


const empleadosRouter = require("./routes/empleados");
app.use("/empleados", empleadosRouter);


const PORT = 3000;
app.listen(PORT, () => console.log("Servidor corriendo en puerto", PORT));
