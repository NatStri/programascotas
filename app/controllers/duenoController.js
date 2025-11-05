const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;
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
    const { dni } = req.body;

    if (!dni) {
        return res.status(400).json({ message: 'DNI requerido.' });
    }

    try {
        const propietarios = await prisma.propietario.findMany({
            select: { id: true, dni: true, nombre: true }
        });
        
        let propietarioEncontrado = null;

        for (const prop of propietarios) {
            const match = await bcrypt.compare(dni.toString(), prop.dni);
            if (match) {
                propietarioEncontrado = prop;
                break;
            }
        }

        if (!propietarioEncontrado) {
            return res.status(401).json({ message: 'Credenciales inválidas.' });
        }

        const token = jwt.sign(
            { id: propietarioEncontrado.id, dni: dni }, 
            JWT_SECRET, 
            { expiresIn: '1h' } 
        );

        res.json({ 
            message: 'Login exitoso', 
            token: token,
            propietario_id: propietarioEncontrado.id,
            nombre: propietarioEncontrado.nombre
        });

    } catch (error) {
        console.error('Error durante el login:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};