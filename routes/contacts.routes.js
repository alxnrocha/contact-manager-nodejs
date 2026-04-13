const express = require('express');
const router = express.Router();
const path = require('path');
const db = require('../config/db');

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'form.html'));
});

router.post("/form", async (req, res) => {
    const {nombre, email, telefono} = req.body;

    if (!nombre || !email) {
        return res.status(400).json({ error: 'Nombre y email son obligatorios' });
    }

    try {
        await db.query(
            'INSERT INTO contactos (nombre, email, telefono) VALUES (?, ?, ?)',
            [nombre, email, telefono]
        );
        res.status(201).json({ message: 'Contacto guardado con éxito' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

router.get('/list', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'list.html'));
});

router.get('/api/contactos', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM contactos');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching contacts' });
    }
});

module.exports = router;
