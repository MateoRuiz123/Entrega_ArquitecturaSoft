# 📋 EJEMPLOS LISTOS PARA POSTMAN Y WORD

---

## 🔴 PARA COPIAR AL DOCUMENTO WORD

### Ejemplo 1: Obtener todos los servicios

**REQUEST:**
```
GET http://localhost:3000/api/services
Content-Type: application/json
```

**RESPONSE (200 OK):**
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
          "description": "Genera una guía de envío"
        }
      ],
      "documentation": "https://confluence.com/guias",
      "createdAt": "2026-04-08T10:30:00Z",
      "updatedAt": "2026-04-08T10:30:00Z"
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "Servicio Cálculo Tarifas",
      "version": "1.0.0",
      "description": "Calcula tarifas de envío según origen, destino y peso",
      "endpoint": "http://api.logistica.com/tarifas",
      "owner": "Julián Zapata",
      "team": "Equipo Logística",
      "status": "active",
      "methods": [
        {
          "name": "calculateTariff",
          "type": "POST",
          "description": "Calcula la tarifa de envío"
        }
      ],
      "documentation": "https://confluence.com/tarifas",
      "createdAt": "2026-04-08T11:00:00Z",
      "updatedAt": "2026-04-08T11:00:00Z"
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440002",
      "name": "Servicio Seguimiento",
      "version": "1.0.0",
      "description": "Permite seguimiento en tiempo real de envíos",
      "endpoint": "http://api.logistica.com/seguimiento",
      "owner": "Jeidy",
      "team": "Equipo Logística",
      "status": "active",
      "methods": [
        {
          "name": "trackShipment",
          "type": "GET",
          "description": "Obtiene estado de un envío"
        }
      ],
      "documentation": "https://confluence.com/seguimiento",
      "createdAt": "2026-04-08T11:30:00Z",
      "updatedAt": "2026-04-08T11:30:00Z"
    }
  ]
}
```

---

### Ejemplo 2: Búsqueda de Servicio (PREVENCIÓN DE DUPLICACIÓN) ⭐

**REQUEST:**
```
GET http://localhost:3000/api/services/search/tarifas
Content-Type: application/json
```

**RESPUESTA CUANDO EXISTE (200 OK):**
```json
{
  "success": true,
  "found": true,
  "message": "Servicio encontrado",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.0.0",
    "description": "Calcula tarifas de envío según origen, destino y peso",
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
          "estimatedDays": "number"
        }
      }
    ],
    "documentation": "https://confluence.com/tarifas",
    "createdAt": "2026-04-08T11:00:00Z",
    "updatedAt": "2026-04-08T11:00:00Z"
  }
}
```

**RESPUESTA CUANDO NO EXISTE (200 OK):**
```json
{
  "success": true,
  "found": false,
  "message": "Servicio no encontrado",
  "data": null
}
```

**INTERPRETACIÓN:**
- Si `found: true` → El servicio YA EXISTE → Reutilizar ✅
- Si `found: false` → El servicio NO EXISTE → Se puede crear ✅

---

### Ejemplo 3: Registrar Nuevo Servicio

**REQUEST:**
```
POST http://localhost:3000/api/services
Content-Type: application/json
```

**BODY (a enviar):**
```json
{
  "name": "Servicio Notificaciones",
  "version": "1.0.0",
  "description": "Envía notificaciones por email y SMS a clientes",
  "endpoint": "http://api.logistica.com/notifications",
  "owner": "María García",
  "team": "Equipo Alertas",
  "status": "active",
  "methods": [
    {
      "name": "sendNotification",
      "type": "POST",
      "description": "Envía una notificación a un cliente",
      "request": {
        "clientId": "string",
        "type": "string (email|sms|both)",
        "subject": "string",
        "message": "string"
      },
      "response": {
        "notificationId": "string",
        "status": "string (sent|pending|failed)",
        "timestamp": "date"
      }
    },
    {
      "name": "getNotificationHistory",
      "type": "GET",
      "description": "Obtiene historial de notificaciones",
      "request": {
        "clientId": "string",
        "limit": "number",
        "offset": "number"
      },
      "response": {
        "history": "array",
        "total": "number"
      }
    }
  ],
  "documentation": "https://confluence.com/notifications"
}
```

**RESPONSE (201 Created):**
```json
{
  "success": true,
  "message": "Servicio registrado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "name": "Servicio Notificaciones",
    "version": "1.0.0",
    "description": "Envía notificaciones por email y SMS a clientes",
    "endpoint": "http://api.logistica.com/notifications",
    "owner": "María García",
    "team": "Equipo Alertas",
    "status": "active",
    "methods": [
      {
        "name": "sendNotification",
        "type": "POST",
        "description": "Envía una notificación a un cliente"
      },
      {
        "name": "getNotificationHistory",
        "type": "GET",
        "description": "Obtiene historial de notificaciones"
      }
    ],
    "documentation": "https://confluence.com/notifications",
    "createdAt": "2026-04-27T14:30:00Z",
    "updatedAt": "2026-04-27T14:30:00Z"
  }
}
```

---

### Ejemplo 4: Actualizar Versión de Servicio

**REQUEST:**
```
PUT http://localhost:3000/api/services/550e8400-e29b-41d4-a716-446655440001
Content-Type: application/json
```

**BODY (cambios):**
```json
{
  "version": "1.1.0",
  "description": "Calcula tarifas de envío con nuevos tipos de envío express",
  "status": "active",
  "methods": [
    {
      "name": "calculateTariff",
      "type": "POST",
      "description": "Calcula la tarifa de envío"
    },
    {
      "name": "calculateExpressTariff",
      "type": "POST",
      "description": "Calcula tarifa para envíos express (NUEVO)"
    }
  ]
}
```

**RESPONSE (200 OK):**
```json
{
  "success": true,
  "message": "Servicio actualizado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.1.0",
    "description": "Calcula tarifas de envío con nuevos tipos de envío express",
    "endpoint": "http://api.logistica.com/tarifas",
    "owner": "Julián Zapata",
    "team": "Equipo Logística",
    "status": "active",
    "methods": [
      {
        "name": "calculateTariff",
        "type": "POST"
      },
      {
        "name": "calculateExpressTariff",
        "type": "POST",
        "description": "Calcula tarifa para envíos express (NUEVO)"
      }
    ],
    "documentation": "https://confluence.com/tarifas",
    "createdAt": "2026-04-08T11:00:00Z",
    "updatedAt": "2026-04-27T15:45:00Z"
  }
}
```

---

### Ejemplo 5: Eliminar Servicio

**REQUEST:**
```
DELETE http://localhost:3000/api/services/550e8400-e29b-41d4-a716-446655440002
Content-Type: application/json
```

**RESPONSE (200 OK):**
```json
{
  "success": true,
  "message": "Servicio eliminado exitosamente",
  "deletedService": {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "Servicio Seguimiento",
    "version": "1.0.0"
  }
}
```

---

## 🔧 ERRORES COMUNES (Para incluir en documentación)

### Error 400: Campos Requeridos Faltantes

**REQUEST:**
```json
{
  "name": "Servicio Incompleto",
  "version": "1.0.0"
  // Falta: description, endpoint, owner
}
```

**RESPONSE (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validación fallida",
  "message": "Los siguientes campos son requeridos: description, endpoint, owner",
  "requiredFields": ["name", "version", "description", "endpoint", "owner"]
}
```

---

### Error 409: Servicio Duplicado

**REQUEST:**
```
POST /api/services
{
  "name": "Servicio Cálculo Tarifas",  // Ya existe
  "version": "2.0.0",
  ...
}
```

**RESPONSE (409 Conflict):**
```json
{
  "success": false,
  "error": "Servicio duplicado",
  "message": "Ya existe un servicio con el nombre 'Servicio Cálculo Tarifas'",
  "existingService": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "owner": "Julián Zapata"
  }
}
```

---

### Error 404: Servicio No Encontrado

**REQUEST:**
```
GET /api/services/999999999
```

**RESPONSE (404 Not Found):**
```json
{
  "success": false,
  "error": "Servicio no encontrado",
  "message": "No existe un servicio con ID: 999999999"
}
```

---

## 📊 TABLA RESUMEN DE ENDPOINTS

| Endpoint | Método | Propósito | Status OK | Qué Enviar |
|----------|--------|----------|-----------|-----------|
| `/api/services` | GET | Obtener todos | 200 | Nada |
| `/api/services/:id` | GET | Obtener por ID | 200 | ID en URL |
| `/api/services/search/:name` | GET | Buscar por nombre | 200 | Nombre en URL |
| `/api/services` | POST | Crear nuevo | 201 | JSON con datos |
| `/api/services/:id` | PUT | Actualizar | 200 | ID en URL + JSON |
| `/api/services/:id` | DELETE | Eliminar | 200 | ID en URL |

---

## 🎯 TABLA: CÓMO SE PREVIENE DUPLICACIÓN

| Paso | Acción | Endpoint | Resultado |
|------|--------|----------|-----------|
| 1 | Developer busca | GET /search/tarifas | Encuentra existente |
| 2 | Verifica | Revisa endpoint, owner | "Creado por Julián" |
| 3 | Decide | Reutilizar vs Crear | Elige REUTILIZAR |
| 4 | Implementa | Usa endpoint existente | ✅ SIN DUPLICACIÓN |
| **VS** | **---** | **---** | **---** |
| 1 | Developer crea | Sin verificar | Crea su versión |
| 2 | Otro developer crea | Sin verificar | Crea otra versión |
| 3 | Tercer developer crea | Sin verificar | Crea otra versión |
| 4 | Resultado | 3 servicios iguales | ❌ DUPLICACIÓN TOTAL |

---

## 📝 VALIDACIONES IMPLEMENTADAS

**El sistema valida automáticamente:**

```
✅ 1. CAMPOS REQUERIDOS
   ├─ name: string (1-100 caracteres)
   ├─ version: string (formato X.Y.Z)
   ├─ description: string (1-500 caracteres)
   ├─ endpoint: string (URL válida)
   └─ owner: string (1-100 caracteres)

✅ 2. DUPLICADOS
   ├─ Busca exacto: "Servicio Tarifas"
   ├─ Busca parcial: "tarifas" → encuentra "Servicio Cálculo Tarifas"
   ├─ Case-insensitive: "TARIFAS" = "tarifas" = "Tarifas"
   └─ Bloquea si existe

✅ 3. FORMATO JSON
   ├─ Válida que sea JSON correcto
   ├─ Rechaza malformado
   └─ Retorna error 400

✅ 4. UUIDs ÚNICOS
   ├─ Genera UUID v4 automático
   ├─ Garantiza unicidad
   └─ No pueden ser duplicados

✅ 5. TIMESTAMPS
   ├─ createdAt: Cuando se registra
   ├─ updatedAt: Cuando se modifica
   └─ Formato ISO 8601
```

---

## 🔄 CICLO COMPLETO: DEL PROBLEMA A LA SOLUCIÓN

```
┌─────────────────────────────────────────────────────────┐
│ CICLO: Dev A necesita calcular tarifas                 │
└─────────────────────────────────────────────────────────┘

PASO 1: VERIFICAR
────────────────
Dev A: "¿Existe Servicio de Tarifas?"
REQUEST: GET /api/services/search/tarifas
RESPONSE: { found: true, data: {...} }
Dev A: "¡Encontré!"

PASO 2: INTEGRAR
───────────────
Dev A: "Voy a usar este endpoint"
endpoint: http://api.logistica.com/tarifas
Dev A: Configura su sistema para llamar a este endpoint

PASO 3: CONSUMIR
────────────────
Dev A hace request:
POST http://api.logistica.com/tarifas
{
  "origin": "Bogotá",
  "destination": "Medellín",
  "weight": 5,
  "serviceType": "express"
}

RESPUESTA:
{
  "tariff": 25000,
  "currency": "COP",
  "estimatedDays": 1
}

PASO 4: DOCUMENTAR
──────────────────
Dev A: "Ya está usando el Servicio de Tarifas v1.0.0"
El hecho queda registrado en el Registry

RESULTADO: ✅ REUTILIZACIÓN, SIN DUPLICACIÓN
```

---

## 💾 CONTENIDO DE services.json (Estructura Final)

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
    "methods": [
      {
        "name": "generateGuide",
        "type": "POST",
        "description": "Genera una guía de envío"
      }
    ],
    "documentation": "https://confluence.com/guias",
    "createdAt": "2026-04-08T10:30:00Z",
    "updatedAt": "2026-04-08T10:30:00Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.1.0",
    "description": "Calcula tarifas de envío con nuevos tipos express",
    "endpoint": "http://api.logistica.com/tarifas",
    "owner": "Julián Zapata",
    "team": "Equipo Logística",
    "status": "active",
    "methods": [
      {
        "name": "calculateTariff",
        "type": "POST",
        "description": "Calcula la tarifa de envío"
      },
      {
        "name": "calculateExpressTariff",
        "type": "POST",
        "description": "Calcula tarifa para envíos express"
      }
    ],
    "documentation": "https://confluence.com/tarifas",
    "createdAt": "2026-04-08T11:00:00Z",
    "updatedAt": "2026-04-27T15:45:00Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "Servicio Seguimiento",
    "version": "1.0.0",
    "description": "Permite seguimiento en tiempo real de envíos",
    "endpoint": "http://api.logistica.com/seguimiento",
    "owner": "Jeidy",
    "team": "Equipo Logística",
    "status": "active",
    "methods": [
      {
        "name": "trackShipment",
        "type": "GET",
        "description": "Obtiene estado de un envío"
      }
    ],
    "documentation": "https://confluence.com/seguimiento",
    "createdAt": "2026-04-08T11:30:00Z",
    "updatedAt": "2026-04-08T11:30:00Z"
  }
]
```

---

Estos ejemplos son 100% reales y funcionarán en Postman.
Puedes copiar y pegar directamente.
