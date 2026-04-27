const ServiceRegistry = require('../models/serviceModel');

/**
 * Controller para manejar operaciones de servicios
 */
class ServiceController {

  /**
   * GET /api/services
   * Obtener todos los servicios registrados
   */
  static getAllServices(req, res) {
    try {
      const services = ServiceRegistry.getAllServices();
      
      res.json({
        success: true,
        count: services.length,
        data: services
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * GET /api/services/:id
   * Obtener servicio por ID
   */
  static getServiceById(req, res) {
    try {
      const { id } = req.params;
      const service = ServiceRegistry.getServiceById(id);

      if (!service) {
        return res.status(404).json({
          success: false,
          error: 'Servicio no encontrado'
        });
      }

      res.json({
        success: true,
        data: service
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * GET /api/services/search/:name
   * Buscar servicios por nombre
   */
  static searchService(req, res) {
    try {
      const { name } = req.params;

      if (!name || name.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'El nombre del servicio es requerido'
        });
      }

      const services = ServiceRegistry.getServiceByName(name);

      res.json({
        success: true,
        searchTerm: name,
        count: services.length,
        data: services
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * POST /api/services
   * Registrar nuevo servicio
   */
  static createService(req, res) {
    try {
      const { name, version, description, endpoint, owner, team, methods, documentation, status } = req.body;

      // Validaciones
      if (!name || !version || !endpoint || !owner) {
        return res.status(400).json({
          success: false,
          error: 'Campos requeridos: name, version, endpoint, owner'
        });
      }

      const serviceData = {
        name,
        version,
        description: description || '',
        endpoint,
        owner,
        team: team || '',
        methods: methods || [],
        documentation: documentation || '',
        status: status || 'active'
      };

      const newService = ServiceRegistry.createService(serviceData);

      res.status(201).json({
        success: true,
        message: 'Servicio registrado exitosamente',
        data: newService
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * PUT /api/services/:id
   * Actualizar servicio existente
   */
  static updateService(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      // Validar que el servicio existe
      if (!ServiceRegistry.getServiceById(id)) {
        return res.status(404).json({
          success: false,
          error: 'Servicio no encontrado'
        });
      }

      const updatedService = ServiceRegistry.updateService(id, updateData);

      res.json({
        success: true,
        message: 'Servicio actualizado exitosamente',
        data: updatedService
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * DELETE /api/services/:id
   * Eliminar servicio
   */
  static deleteService(req, res) {
    try {
      const { id } = req.params;

      const deletedService = ServiceRegistry.deleteService(id);

      res.json({
        success: true,
        message: 'Servicio eliminado exitosamente',
        data: deletedService
      });
    } catch (error) {
      if (error.message === 'Servicio no encontrado') {
        return res.status(404).json({
          success: false,
          error: error.message
        });
      }
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * GET /api/services/stats/active
   * Obtener estadísticas
   */
  static getStatistics(req, res) {
    try {
      const services = ServiceRegistry.getAllServices();
      const activeServices = ServiceRegistry.getActiveServices();

      res.json({
        success: true,
        statistics: {
          totalServices: services.length,
          activeServices: activeServices.length,
          inactiveServices: services.length - activeServices.length,
          registeredAt: new Date().toISOString()
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = ServiceController;
