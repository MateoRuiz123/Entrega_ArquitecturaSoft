# ENTREGA FINAL - Service Registry API

---

## 1. DEFINICIÓN DEL PROBLEMA

### Problemática Identificada
**Redundancia de servicios en equipos de desarrollo distribuidos**

En una arquitectura de microservicios tradicional sin gobernanza:
- ❌ Múltiples desarrolladores crean servicios idénticos
- ❌ No existe registro centralizado de servicios disponibles
- ❌ Falta de documentación consistente
- ❌ Servicios "fantasma" que nadie mantiene
- ❌ Dificultad para encontrar servicios existentes

### Impacto
- **Duplicación de esfuerzo**: Mismo trabajo hecho 3 veces
- **Inconsistencia**: Diferentes versiones de lo mismo
- **Mantenimiento**: Actualizar código en múltiples lugares
- **Costos**: Infraestructura innecesaria

---

## 2. TABLA DEL PATRÓN

| Aspecto | Descripción |
|--------|------------|
| **Nombre del Patrón** | Service Registry / Service Discovery |
| **Tipo de Patrón** | Patrón Estructural SOA |
| **Problema Resuelto** | Localización dinámica de servicios |
| **Contexto** | Arquitectura de microservicios y SOA |
| **Solución Implementada** | Registro centralizado REST de servicios |
| **Ventajas** | Evita duplicación, centraliza documentación, facilita consumo |
| **Desventajas** | Punto único de fallo, requiere mantenimiento |
| **Fuente** | Microservices Patterns - Chris Richardson (2018) |

---

## 3. PATRÓN SOA: SOLUCIÓN

### ¿Por qué SOA (Service-Oriented Architecture)?

SOA establece principios para crear servicios reutilizables:

1. **Autonomía**: Cada servicio es independiente
2. **Reusabilidad**: Servicios disponibles para múltiples clientes
3. **Discoverabilidad**: Fácil de encontrar y documentar
4. **Composición**: Otros servicios pueden consumirlos

### Cómo se aplica en tu solución

```
ANTES (Sin SOA):
Developer 1 → Crea Servicio Tarifas
Developer 2 → Crea otro Servicio Tarifas (no sabe que existe)
Developer 3 → Crea otro Servicio Tarifas (duplicado)
CAOS ❌

DESPUÉS (Con Service Registry - SOA):
Developer 1 → Crea Servicio Tarifas → Lo registra en Registry
Developer 2 → Busca en Registry → Encuentra el de Developer 1 → Lo reutiliza
Developer 3 → Busca en Registry → Encuentra el mismo → Lo reutiliza
ORDEN ✅
```

### La Solución: Service Registry API

El **Service Registry** es un catálogo centralizado donde:
- ✅ Se registran todos los servicios disponibles
- ✅ Se busca antes de crear nuevos
- ✅ Se mantiene documentación actualizada
- ✅ Se controla versiones de servicios

---

## 4. CONSTRUCCIÓN DEL SERVICIO

### Tecnología Elegida

```
Lenguaje:    Node.js (JavaScript)
Framework:   Express.js (web framework)
Base Datos:  JSON (escalable a MongoDB/PostgreSQL)
Patrón:      MVC (Model-View-Controller)
API Style:   REST (Representational State Transfer)
```

### Estructura del Proyecto

```
service-registry-api/
├── src/
│   ├── index.js                 ← Punto de entrada
│   ├── controllers/
│   │   └── serviceController.js ← Lógica de negocio CRUD
│   ├── models/
│   │   └── serviceModel.js      ← Acceso a datos (services.json)
│   └── routes/
│       └── services.js          ← Definición de endpoints REST
├── data/
│   └── services.json            ← Base de datos JSON
└── docs/
    ├── ARQUITECTURA.md
    └── postman-examples.md
```

### Componentes Clave

#### 1. **Express Server** (index.js)
```javascript
const express = require('express');
const app = express();
app.use(express.json());
app.listen(3000, () => {
  console.log('Service Registry corriendo en puerto 3000');
});
```

#### 2. **Rutas REST** (routes/services.js)
```javascript
GET    /api/services              → Obtener todos
GET    /api/services/:id          → Obtener por ID
GET    /api/services/search/:name → Buscar por nombre (PREVIENE DUPLICACIÓN)
POST   /api/services              → Registrar nuevo
PUT    /api/services/:id          → Actualizar
DELETE /api/services/:id          → Eliminar
```

#### 3. **Controlador** (controllers/serviceController.js)
Maneja la lógica:
- Validación de campos obligatorios
- Búsqueda de duplicados
- Conversión de datos
- Gestión de errores

#### 4. **Modelo** (models/serviceModel.js)
Accede a datos:
- Lectura desde services.json
- Escritura de cambios
- Mantiene consistencia
- Valida integridad

#### 5. **Base de Datos** (data/services.json)
```json
[
  {
    "id": "uuid",
    "name": "Servicio Guías",
    "version": "1.0.0",
    "description": "Genera guías de envío",
    "endpoint": "http://api.logistica.com/guias",
    "owner": "Mateo Rivera",
    "team": "Equipo Logística",
    "status": "active",
    "methods": [
      {
        "name": "generateGuide",
        "type": "POST",
        "description": "Genera una guía"
      }
    ],
    "createdAt": "2026-04-08T10:30:00Z",
    "updatedAt": "2026-04-08T10:30:00Z"
  }
]
```

---

## 5. PASO A PASO: CÓMO SE IMPLEMENTÓ

### Fase 1: Análisis y Diseño
1. **Identificar problema**: Redundancia de servicios
2. **Seleccionar patrón**: Service Registry
3. **Diseñar API**: 6 endpoints REST para CRUD
4. **Definir estructura**: Modelo MVC

### Fase 2: Implementación de Rutas
```javascript
// routes/services.js
router.get('/', getAllServices);
router.get('/search/:name', searchService);
router.post('/', createService);
router.put('/:id', updateService);
router.delete('/:id', deleteService);
```

### Fase 3: Implementación de Controlador
```javascript
// controllers/serviceController.js
const getAllServices = (req, res) => {
  const services = ServiceModel.getAll();
  res.json({ success: true, data: services });
};

const createService = (req, res) => {
  // Validar campos obligatorios
  // Buscar duplicados
  // Crear nuevo servicio
  // Guardar en JSON
  // Retornar respuesta
};
```

### Fase 4: Implementación de Modelo
```javascript
// models/serviceModel.js
class ServiceRegistry {
  constructor() {
    this.filePath = './data/services.json';
    this.services = this.loadServices();
  }

  loadServices() {
    return JSON.parse(fs.readFileSync(this.filePath));
  }

  saveServices() {
    fs.writeFileSync(this.filePath, JSON.stringify(this.services, null, 2));
  }
}
```

### Fase 5: Validaciones Implementadas
✅ Campos obligatorios (name, version, endpoint, owner)
✅ Búsqueda de duplicados por nombre
✅ UUIDs únicos para cada servicio
✅ Timestamps de auditoría (createdAt, updatedAt)
✅ Validación de formato JSON
✅ Case-insensitive en búsquedas

---

## 6. EJEMPLO FUNCIONAL

### Caso 1: Evitar Duplicación

```
PASO 1: Developer busca si existe "Servicio Tarifas"
REQUEST:  GET /api/services/search/tarifas
RESPONSE:
{
  "success": true,
  "found": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.0.0",
    "endpoint": "http://api.logistica.com/tarifas",
    "owner": "Julián Zapata"
  }
}

RESULTADO: ✅ Developer usa el existente en lugar de crear nuevo
BENEFICIO: Se evita duplicación
```

### Caso 2: Registrar Nuevo Servicio

```
PASO 1: Developer registra nuevo servicio
REQUEST:  POST /api/services
BODY:
{
  "name": "Servicio Notificaciones",
  "version": "1.0.0",
  "description": "Envía notificaciones por email",
  "endpoint": "http://api.logistica.com/notifications",
  "owner": "María García",
  "team": "Equipo Alertas",
  "methods": [
    {
      "name": "sendNotification",
      "type": "POST",
      "description": "Envía una notificación"
    }
  ]
}

RESPONSE (201 Created):
{
  "success": true,
  "message": "Servicio registrado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "name": "Servicio Notificaciones",
    "version": "1.0.0",
    ...
  }
}

RESULTADO: ✅ Servicio disponible para todo el equipo
BENEFICIO: Gobernanza SOA establecida
```

### Caso 3: Actualizar Versión

```
PASO 1: Se actualiza a versión 1.1 del Servicio Tarifas
REQUEST:  PUT /api/services/550e8400-e29b-41d4-a716-446655440001
BODY:
{
  "version": "1.1.0",
  "description": "Incluye nuevos tipos de envío express"
}

RESPONSE:
{
  "success": true,
  "message": "Servicio actualizado",
  "data": {
    "version": "1.1.0",
    "updatedAt": "2026-04-27T14:30:00Z"
  }
}

RESULTADO: ✅ Versión actualizada, histórico mantenido
BENEFICIO: Control de versiones de servicios
```

---

## 7. RESULTADOS Y VALIDACIÓN

### ✅ Objetivos Alcanzados

| Objetivo | Estado | Evidencia |
|----------|--------|-----------|
| Evitar redundancia de servicios | ✅ Completado | Búsqueda previene duplicados |
| Registro centralizado | ✅ Completado | API con 6 endpoints funcionales |
| Documentación obligatoria | ✅ Completado | Campos de documentación en cada servicio |
| Gobernanza SOA | ✅ Completado | Validaciones y control de versiones |
| API REST profesional | ✅ Completado | Código limpio, MVC, manejo de errores |

### 📊 Métricas del Proyecto

- **Endpoints implementados**: 6 (CRUD completo + búsqueda)
- **Patrones aplicados**: MVC, REST, Service Registry
- **Tecnologías**: Node.js, Express, JSON
- **Documentación**: Completa (README, ARQUITECTURA, ejemplos)
- **Validaciones**: 5 tipos de validaciones

---

## 8. CONCLUSIONES

### Problema Resuelto
La arquitectura **Service Registry REST** soluciona la redundancia de servicios mediante:
- ✅ Búsqueda centralizada
- ✅ Documentación obligatoria
- ✅ Versioning controlado
- ✅ Principios SOA establecidos

### Valor Entregado
- **Para desarrolladores**: Fácil encontrar y reutilizar servicios
- **Para arquitectos**: Control y gobernanza
- **Para el negocio**: Reducción de costos y tiempos

### Escalabilidad Futura
- Migrar de JSON a MongoDB/PostgreSQL
- Agregar autenticación OAuth2
- Implementar Service Discovery automático
- Agregar métricas y monitoring

---

**Autores**: Mateo Rivera, Julián Zapata, Jeidy
**Fecha**: Abril 2026
**Versión**: 3.0 - Entrega Final
