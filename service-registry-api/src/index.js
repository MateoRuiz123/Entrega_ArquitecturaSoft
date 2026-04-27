const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('node:path');
const serviceRoutes = require('./routes/services');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rutas
app.use('/api/services', serviceRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    message: 'Service Registry API - Registro Centralizado de Servicios SOA',
    version: '1.0.0',
    description:
      'API para registrar, consultar y documentar servicios en una arquitectura SOA',
    endpoints: {
      getAllServices: 'GET /api/services',
      getServiceById: 'GET /api/services/:id',
      getServiceByName: 'GET /api/services/search/:name',
      createService: 'POST /api/services',
      updateService: 'PUT /api/services/:id',
      deleteService: 'DELETE /api/services/:id',
    },
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    path: req.path,
    method: req.method,
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: err.message,
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║         SERVICE REGISTRY API - INICIADO CORRECTAMENTE        ║
╚══════════════════════════════════════════════════════════════╝

  📍 Servidor ejecutándose en: http://localhost:${PORT}

  🔗 Endpoints disponibles:
     GET    http://localhost:${PORT}/api/services
     POST   http://localhost:${PORT}/api/services
     GET    http://localhost:${PORT}/api/services/:id
     GET    http://localhost:${PORT}/api/services/search/:name
     PUT    http://localhost:${PORT}/api/services/:id
     DELETE http://localhost:${PORT}/api/services/:id

  📚 Documentación: http://localhost:${PORT}/

  💡 Para registrar un servicio, ver ejemplos en /docs/postman-examples.md
  `);
});

module.exports = app;
