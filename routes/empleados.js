const express = require("express");
const router = express.Router();
const db = require("../models/db");

// GET -- listar empleados
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM empleados");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST  crear empleado
router.post("/", async (req, res) => {
  const { nombre, apellido, trabajo, edad, salario, mail } = req.body;

  try {
    await db.query(
      "INSERT INTO empleados (nombre, apellido, trabajo, edad, salario, mail) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, apellido, trabajo, edad, salario, mail]
    );
    res.json({ mensaje: "Empleado agregado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT  actualizar empleado
router.put("/:id", async (req, res) => {
  const { nombre, apellido, trabajo, edad, salario, mail } = req.body;

  try {
    await db.query(
      "UPDATE empleados SET nombre=?, apellido=?, trabajo=?, edad=?, salario=?, mail=? WHERE id=?",
      [nombre, apellido, trabajo, edad, salario, mail, req.params.id]
    );
    res.json({ mensaje: "Empleado actualizado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE  eliminar empleado
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM empleados WHERE id=?", [req.params.id]);
    res.json({ mensaje: "Empleado eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
