const fs = require('node:fs');
const path = require('node:path');
const { v4: uuidv4 } = require('uuid');

// Ruta del archivo de almacenamiento
const dataFile = path.join(__dirname, '../../data/services.json');

// Asegurar que la carpeta data existe
const dataDir = path.dirname(dataFile);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Inicializar archivo si no existe
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
}

class ServiceRegistry {
  /**
   * Obtener todos los servicios
   */
  static getAllServices() {
    try {
      const data = fs.readFileSync(dataFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  /**
   * Obtener servicio por ID
   */
  static getServiceById(id) {
    const services = this.getAllServices();
    return services.find((service) => service.id === id) || null;
  }

  /**
   * Buscar servicios por nombre
   */
  static getServiceByName(name) {
    const services = this.getAllServices();
    return services.filter((service) =>
      service.name.toLowerCase().includes(name.toLowerCase()),
    );
  }

  /**
   * Crear nuevo servicio
   */
  static createService(serviceData) {
    try {
      const services = this.getAllServices();

      // Validar que no exista un servicio con el mismo nombre y versión
      const exists = services.some(
        (s) => s.name === serviceData.name && s.version === serviceData.version,
      );

      if (exists) {
        throw new Error(
          `Servicio ${serviceData.name} v${serviceData.version} ya existe`,
        );
      }

      const newService = {
        id: uuidv4(),
        name: serviceData.name,
        version: serviceData.version,
        description: serviceData.description,
        endpoint: serviceData.endpoint,
        owner: serviceData.owner,
        team: serviceData.team,
        status: serviceData.status || 'active',
        methods: serviceData.methods || [],
        documentation: serviceData.documentation || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      services.push(newService);
      fs.writeFileSync(dataFile, JSON.stringify(services, null, 2));

      return newService;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar servicio
   */
  static updateService(id, updateData) {
    try {
      let services = this.getAllServices();
      const index = services.findIndex((s) => s.id === id);

      if (index === -1) {
        throw new Error('Servicio no encontrado');
      }

      services[index] = {
        ...services[index],
        ...updateData,
        id: services[index].id, // No permite cambiar ID
        createdAt: services[index].createdAt, // No permite cambiar fecha creación
        updatedAt: new Date().toISOString(),
      };

      fs.writeFileSync(dataFile, JSON.stringify(services, null, 2));
      return services[index];
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar servicio
   */
  static deleteService(id) {
    try {
      let services = this.getAllServices();
      const index = services.findIndex((s) => s.id === id);

      if (index === -1) {
        throw new Error('Servicio no encontrado');
      }

      const deletedService = services[index];
      services.splice(index, 1);
      fs.writeFileSync(dataFile, JSON.stringify(services, null, 2));

      return deletedService;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Contar servicios
   */
  static countServices() {
    return this.getAllServices().length;
  }

  /**
   * Obtener servicios activos
   */
  static getActiveServices() {
    const services = this.getAllServices();
    return services.filter((s) => s.status === 'active');
  }
}

module.exports = ServiceRegistry;
