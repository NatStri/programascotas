const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;
console.log("🧩 JWT_SECRET:", JWT_SECRET);
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10);

exports.crearPropietario = async (req, res) => {
    const { nombre, dni } = req.body;
    
    if (!nombre || !dni) {
        return res.status(400).json({ message: 'Nombre y DNI son requeridos.' });
    }

    try {
        const dniHash = await bcrypt.hash(dni.toString(), BCRYPT_SALT_ROUNDS);

        const nuevoPropietario = await prisma.propietario.create({
            data: {
                nombre,
                dni: dniHash,
            },
        });

        res.status(201).json({ 
            message: 'Dueño registrado con éxito.', 
            id: nuevoPropietario.id 
        });

    } catch (error) {
        if (error.code === 'P2002') {
             return res.status(409).json({ message: 'Error: El DNI ya está registrado.' });
        }
        console.error('Error al registrar dueño:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};

exports.loginPropietario = async (req, res) => {
  try {
    console.log("🔍 Body recibido:", req.body); // <--- agrega esto
    const { dni } = req.body;

    const propietarios = await prisma.propietario.findMany();
    console.log("📋 Propietarios en la base de datos:", propietarios); // <--- y esto

    for (let propietario of propietarios) {
      const match = await bcrypt.compare(dni, propietario.dni);
      if (match) {
        const token = jwt.sign(
          { propietarioId: propietario.id },
          process.env.JWT_SECRET,
          { expiresIn: '1h' }
        );
        return res.json({
          message: "Login exitoso",
          token,
          propietario_id: propietario.id,
          nombre: propietario.nombre,
        });
      }
    }

    return res.status(401).json({ message: "DNI incorrecto" });
  } catch (error) {
    console.error("💥 Error en loginPropietario:", error); // <--- y esto
    res.status(500).json({ message: "Error interno del servidor." });
  }
}