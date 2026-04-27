# Ejemplos de Uso - Service Registry API

## 📌 Instrucciones para Postman

1. Abre Postman
2. Crea una nueva colección llamada "Service Registry"
3. Copia los ejemplos siguientes para probar los endpoints
4. Asegúrate de que el servidor esté corriendo en `http://localhost:3000`

---

## 1️⃣ OBTENER TODOS LOS SERVICIOS

**Endpoint:** `GET /api/services`

```http
GET http://localhost:3000/api/services
Content-Type: application/json
```

**Response esperada (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Servicio Guías",
      "version": "1.0.0",
      "description": "Genera guías de envío para clientes",
      "endpoint": "http://api.logistica.com/guias",
      "owner": "Mateo Rivera",
      "team": "Equipo Logística",
      "status": "active",
      "methods": [
        {
          "name": "generateGuide",
          "type": "POST",
          "description": "Genera una guía de envío",
          "request": {
            "customerId": "string",
            "origin": "string",
            "destination": "string",
            "weight": "number"
          },
          "response": {
            "guideNumber": "string",
            "status": "string",
            "createdAt": "date"
          }
        }
      ],
      "documentation": "https://confluence.com/guias",
      "createdAt": "2026-04-08T10:30:00Z",
      "updatedAt": "2026-04-08T10:30:00Z"
    }
  ]
}
```

---

## 2️⃣ REGISTRAR UN NUEVO SERVICIO (Ejemplo: Cálculo de Tarifas)

**Endpoint:** `POST /api/services`

```http
POST http://localhost:3000/api/services
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "name": "Servicio Cálculo Tarifas",
  "version": "1.0.0",
  "description": "Calcula las tarifas de envío según origen, destino y peso",
  "endpoint": "http://api.logistica.com/tarifas",
  "owner": "Julián Zapata",
  "team": "Equipo Logística",
  "status": "active",
  "methods": [
    {
      "name": "calculateTariff",
      "type": "POST",
      "description": "Calcula la tarifa de envío",
      "request": {
        "origin": "string (ciudad)",
        "destination": "string (ciudad)",
        "weight": "number (kg)",
        "serviceType": "string (estándar|express|cargo)"
      },
      "response": {
        "tariff": "number",
        "currency": "string (COP)",
        "estimatedDays": "number",
        "calculation": "object"
      }
    },
    {
      "name": "getTariffHistory",
      "type": "GET",
      "description": "Obtiene el historial de tarifas",
      "request": {
        "limit": "number",
        "offset": "number"
      },
      "response": {
        "history": "array",
        "total": "number"
      }
    }
  ],
  "documentation": "https://confluence.com/tarifas"
}
```

**Response esperada (201 Created):**
```json
{
  "success": true,
  "message": "Servicio registrado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.0.0",
    "description": "Calcula las tarifas de envío según origen, destino y peso",
    "endpoint": "http://api.logistica.com/tarifas",
    "owner": "Julián Zapata",
    "team": "Equipo Logística",
    "status": "active",
    "methods": [...],
    "documentation": "https://confluence.com/tarifas",
    "createdAt": "2026-04-08T15:45:00Z",
    "updatedAt": "2026-04-08T15:45:00Z"
  }
}
```

---

## 3️⃣ REGISTRAR OTRO SERVICIO (Ejemplo: Seguimiento)

**Endpoint:** `POST /api/services`

**Body (JSON):**
```json
{
  "name": "Servicio Seguimiento",
  "version": "1.0.0",
  "description": "Rastrea envíos en tiempo real y proporciona ubicación",
  "endpoint": "http://api.logistica.com/tracking",
  "owner": "Jeidy Borja",
  "team": "Equipo Logística",
  "status": "active",
  "methods": [
    {
      "name": "trackShipment",
      "type": "GET",
      "description": "Obtiene el estado actual del envío",
      "request": {
        "shipmentId": "string (guideNumber)",
        "format": "string (json|xml)"
      },
      "response": {
        "shipmentId": "string",
        "status": "string (en tránsito|entregado|pendiente)",
        "location": "string",
        "lastUpdate": "date",
        "events": "array"
      }
    }
  ],
  "documentation": "https://confluence.com/tracking"
}
```

---

## 4️⃣ BUSCAR SERVICIOS POR NOMBRE

**Endpoint:** `GET /api/services/search/:name`

```http
GET http://localhost:3000/api/services/search/tarifas
Content-Type: application/json
```

**Response esperada (200 OK):**
```json
{
  "success": true,
  "searchTerm": "tarifas",
  "count": 1,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "Servicio Cálculo Tarifas",
      "version": "1.0.0",
      ...
    }
  ]
}
```

**Nota:** La búsqueda es **case-insensitive**, funciona con búsquedas parciales.

---

## 5️⃣ OBTENER UN SERVICIO ESPECÍFICO

**Endpoint:** `GET /api/services/:id`

```http
GET http://localhost:3000/api/services/550e8400-e29b-41d4-a716-446655440001
Content-Type: application/json
```

**Response esperada (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.0.0",
    ...
  }
}
```

---

## 6️⃣ ACTUALIZAR UN SERVICIO

**Endpoint:** `PUT /api/services/:id`

```http
PUT http://localhost:3000/api/services/550e8400-e29b-41d4-a716-446655440001
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "version": "1.1.0",
  "description": "Calcula tarifas v1.1 - con descuentos por volumen",
  "status": "active",
  "documentation": "https://confluence.com/tarifas-v1.1"
}
```

**Response esperada (200 OK):**
```json
{
  "success": true,
  "message": "Servicio actualizado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.1.0",
    "description": "Calcula tarifas v1.1 - con descuentos por volumen",
    ...
    "updatedAt": "2026-04-08T16:20:00Z"
  }
}
```

---

## 7️⃣ ELIMINAR UN SERVICIO

**Endpoint:** `DELETE /api/services/:id`

```http
DELETE http://localhost:3000/api/services/550e8400-e29b-41d4-a716-446655440001
Content-Type: application/json
```

**Response esperada (200 OK):**
```json
{
  "success": true,
  "message": "Servicio eliminado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    ...
  }
}
```

---

## 🔍 Búsqueda: Evitar Redundancia

### Escenario Real:

**Antes de crear un nuevo servicio, el developer busca:**

```http
GET http://localhost:3000/api/services/search/cálculo
```

**Resultado:**
```json
{
  "success": true,
  "searchTerm": "cálculo",
  "count": 1,
  "data": [
    {
      "name": "Servicio Cálculo Tarifas",
      "version": "1.0.0",
      "endpoint": "http://api.logistica.com/tarifas",
      "owner": "Julián Zapata",
      ...
    }
  ]
}
```

**Conclusión:** "El servicio ya existe, lo uso en lugar de crear otro." ✅

---

## 📊 Casos de Error

### Error: Servicio no encontrado (GET)
```json
{
  "success": false,
  "error": "Servicio no encontrado"
}
```
**Status:** 404

### Error: Campos requeridos faltando (POST)
```json
{
  "success": false,
  "error": "Campos requeridos: name, version, endpoint, owner"
}
```
**Status:** 400

### Error: Servicio duplicado (POST)
```json
{
  "success": false,
  "error": "Servicio Cálculo Tarifas v1.0.0 ya existe"
}
```
**Status:** 400

---

## 💡 Tips

✅ Siempre busca antes de crear un nuevo servicio  
✅ Documenta bien los métodos (request/response)  
✅ Mantén el versionamiento semántico (1.0.0, 1.1.0, 2.0.0)  
✅ Especifica el owner para responsabilidad  
✅ Actualiza el status a "deprecated" antes de eliminar  
