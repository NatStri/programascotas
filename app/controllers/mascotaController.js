const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.crearMascota = async (req, res) => {
    const { nombre, raza, edad, color, peso, propietario_id } = req.body; 

    if (!nombre || !propietario_id) {
        return res.status(400).json({ message: 'Nombre y propietario_id son requeridos.' });
    }

    try {
        const nuevaMascota = await prisma.mascota.create({
            data: {
                nombre,
                raza,
                edad: edad ? parseInt(edad, 10) : undefined,
                color,
                peso: peso ? parseFloat(peso) : undefined,
                propietario: {
                    connect: { id: parseInt(propietario_id, 10) }
                }
            },
        });

        res.status(201).json({ 
            message: 'Mascota creada con éxito.', 
            id: nuevaMascota.id 
        });
    } catch (error) {
        console.error('Error al crear mascota:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};

exports.listarMascotas = async (req, res) => {
    try {
        const mascotas = await prisma.mascota.findMany({
            include: {
                propietario: {
                    select: {
                        nombre: true,
                        id: true
                    }
                }
            },
            orderBy: {
                nombre: 'asc'
            }
        });
        res.json(mascotas);
    } catch (error) {
        console.error('Error al listar mascotas:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};

exports.modificarMascota = async (req, res) => {
    const { id } = req.params;
    const { nombre, raza, edad, color, peso, propietario_id } = req.body;

    try {
        const mascotaActualizada = await prisma.mascota.update({
            where: { id: parseInt(id, 10) },
            data: {
                nombre, 
                raza, 
                edad: edad ? parseInt(edad, 10) : undefined,
                color, 
                peso: peso ? parseFloat(peso) : undefined,
                propietarioId: propietario_id ? parseInt(propietario_id, 10) : undefined
            },
        });

        res.json({ message: 'Mascota modificada con éxito.', mascota: mascotaActualizada });
    } catch (error) {
        if (error.code === 'P2025') {
             return res.status(404).json({ message: 'Mascota no encontrada.' });
        }
        console.error('Error al modificar mascota:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};

exports.eliminarMascota = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.mascota.delete({
            where: { id: parseInt(id, 10) },
        });

        res.json({ message: 'Mascota eliminada con éxito.' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Mascota no encontrada.' });
        }
        console.error('Error al eliminar mascota:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};