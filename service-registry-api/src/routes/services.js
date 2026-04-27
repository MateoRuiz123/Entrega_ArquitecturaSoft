const express = require('express');
const router = express.Router();
const ServiceController = require('../controllers/serviceController');

/**
 * RUTAS DEL SERVICE REGISTRY
 */

// GET - Obtener todos los servicios
router.get('/', ServiceController.getAllServices);

// GET - Obtener servicios por nombre (búsqueda)
router.get('/search/:name', ServiceController.searchService);

// GET - Obtener servicio específico por ID
router.get('/:id', ServiceController.getServiceById);

// POST - Registrar nuevo servicio
router.post('/', ServiceController.createService);

// PUT - Actualizar servicio
router.put('/:id', ServiceController.updateService);

// DELETE - Eliminar servicio
router.delete('/:id', ServiceController.deleteService);

module.exports = router;
