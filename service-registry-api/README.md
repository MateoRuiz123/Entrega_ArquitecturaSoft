# Service Registry API - Registro Centralizado de Servicios SOA

## 📋 Descripción

API REST que actúa como un **registro centralizado de servicios** en una arquitectura SOA. Permite a los equipos de desarrollo:

- 📝 Registrar servicios con documentación completa
- 🔍 Buscar servicios disponibles antes de crearlos
- 📊 Consultar detalles (endpoints, métodos, owner, versión)
- 🔄 Actualizar información de servicios
- 🗑️ Eliminar servicios obsoletos

## 🎯 Problema que soluciona

En la empresa logística, los equipos de desarrollo **creaban servicios duplicados** porque:
- No existía un registro centralizado de servicios
- Desconocían qué servicios ya existían
- No había documentación de endpoints

**Esta API es la solución**: Un único lugar donde consultar todos los servicios disponibles y sus detalles.

## 🛠️ Instalación

### 1. Clonar o descargar el proyecto

```bash
cd service-registry-api
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar el servidor

```bash
npm start
```

El servidor estará disponible en: **http://localhost:3000**

## 📚 Endpoints Disponibles

### 1. GET /api/services
**Obtener todos los servicios registrados**

```
Request:
GET http://localhost:3000/api/services

Response (200):
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "uuid-1",
      "name": "Servicio Guías",
      "version": "1.0.0",
      "endpoint": "http://api.logistica.com/guias",
      "owner": "Mateo Rivera",
      "team": "Equipo Logística",
      "status": "active",
      ...
    }
  ]
}
```

---

### 2. GET /api/services/search/:name
**Buscar servicios por nombre**

```
Request:
GET http://localhost:3000/api/services/search/tarifas

Response (200):
{
  "success": true,
  "searchTerm": "tarifas",
  "count": 1,
  "data": [...]
}
```

---

### 3. GET /api/services/:id
**Obtener un servicio específico**

```
Request:
GET http://localhost:3000/api/services/uuid-1

Response (200):
{
  "success": true,
  "data": { ... }
}
```

---

### 4. POST /api/services
**Registrar un nuevo servicio**

```
Request:
POST http://localhost:3000/api/services
Content-Type: application/json

Body:
{
  "name": "Servicio Cálculo Tarifas",
  "version": "1.0.0",
  "description": "Calcula las tarifas de envío según origen-destino",
  "endpoint": "http://api.logistica.com/tarifas",
  "owner": "Julián Zapata",
  "team": "Equipo Logística",
  "status": "active",
  "methods": [
    {
      "name": "calculateTariff",
      "type": "POST",
      "description": "Calcula tarifa de envío",
      "request": {
        "origin": "string",
        "destination": "string",
        "weight": "number"
      },
      "response": {
        "tariff": "number",
        "currency": "string"
      }
    }
  ],
  "documentation": "Ver en Confluence: https://wiki/tarifas"
}

Response (201):
{
  "success": true,
  "message": "Servicio registrado exitosamente",
  "data": { ... }
}
```

---

### 5. PUT /api/services/:id
**Actualizar un servicio**

```
Request:
PUT http://localhost:3000/api/services/uuid-1
Content-Type: application/json

Body:
{
  "version": "1.1.0",
  "status": "active",
  "documentation": "URL actualizada"
}

Response (200):
{
  "success": true,
  "message": "Servicio actualizado exitosamente",
  "data": { ... }
}
```

---

### 6. DELETE /api/services/:id
**Eliminar un servicio**

```
Request:
DELETE http://localhost:3000/api/services/uuid-1

Response (200):
{
  "success": true,
  "message": "Servicio eliminado exitosamente",
  "data": { ... }
}
```

## 📁 Estructura del Proyecto

```
service-registry-api/
├── src/
│   ├── index.js                 # Configuración principal Express
│   ├── controllers/
│   │   └── serviceController.js # Lógica de operaciones CRUD
│   ├── models/
│   │   └── serviceModel.js      # Modelo de datos y persistencia
│   ├── routes/
│   │   └── services.js          # Definición de endpoints
│   └── middleware/              # (Para futuras validaciones)
├── data/
│   └── services.json            # Base de datos (archivo JSON)
├── docs/
│   └── postman-examples.md      # Ejemplos para Postman
├── package.json                 # Dependencias
└── README.md                    # Este archivo
```

## 🗂️ Persistencia de Datos

Los servicios se almacenan en **`data/services.json`** (base de datos simple en archivo JSON).

Ejemplo de contenido:

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Servicio Guías",
    "version": "1.0.0",
    "description": "Genera guías de envío para clientes",
    "endpoint": "http://api.logistica.com/guias",
    "owner": "Mateo Rivera",
    "team": "Equipo Logística",
    "status": "active",
    "methods": [...],
    "documentation": "https://confluence.com/guias",
    "createdAt": "2026-04-08T10:30:00Z",
    "updatedAt": "2026-04-08T10:30:00Z"
  }
]
```

## 🚀 Ejemplos de Uso

### Registrar un servicio de ejemplo

```bash
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Servicio Seguimiento",
    "version": "1.0.0",
    "description": "Rastrea envíos en tiempo real",
    "endpoint": "http://api.logistica.com/tracking",
    "owner": "Jeidy Borja",
    "team": "Equipo Logística",
    "status": "active",
    "methods": [
      {
        "name": "trackShipment",
        "type": "GET",
        "description": "Obtiene el estado del envío",
        "request": { "shipmentId": "string" },
        "response": { "status": "string", "location": "string" }
      }
    ]
  }'
```

### Buscar servicios

```bash
curl http://localhost:3000/api/services/search/seguimiento
```

## 📊 Ventajas de esta Solución

✅ **Centralización**: Un único lugar para consultar todos los servicios  
✅ **Documentación**: Cada servicio documenta sus métodos y endpoints  
✅ **Reutilización**: Los developers consultan antes de crear duplicados  
✅ **Control**: Versiones, owners y estado de cada servicio  
✅ **Escalabilidad**: Fácil de migrar a base de datos real (MongoDB, PostgreSQL)  

## 🔒 Seguridad (Futuras Mejoras)

- Autenticación JWT
- Validación de permisos por rol
- Rate limiting
- HTTPS

## 📝 Licencia

MIT

## 👥 Autor

Grupo de Trabajo 23
- Mateo Rivera Ruiz
- Julián Zapata Mira
- Jeidy Dayana Borja Duarte
