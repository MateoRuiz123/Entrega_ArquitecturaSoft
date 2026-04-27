# 📊 DIAGRAMAS PARA EL VIDEO Y DOCUMENTO

---

## DIAGRAMA 1: El Problema (ANTES)

```
┌─────────────────────────────────────────────────────────────┐
│              DESARROLLO SIN GOBERNANZA SOA                  │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Developer 1  │  │ Developer 2  │  │ Developer 3  │
│ (Mateo)      │  │ (Julián)     │  │ (Jeidy)      │
└──────────────┘  └──────────────┘  └──────────────┘
        │                │                │
        ▼                ▼                ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Servicio    │  │  Servicio    │  │  Servicio    │
│  Tarifas 1   │  │  Tarifas 2   │  │  Tarifas 3   │
│              │  │              │  │              │
│ puerto 5001  │  │ puerto 5002  │  │ puerto 5003  │
└──────────────┘  └──────────────┘  └──────────────┘
        │                │                │
        ▼                ▼                ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ PostgreSQL 1 │  │ PostgreSQL 2 │  │ PostgreSQL 3 │
│              │  │              │  │              │
│ 50 GB BD     │  │ 50 GB BD     │  │ 50 GB BD     │
│              │  │              │  │              │
│ (Iguales)    │  │ (Iguales)    │  │ (Iguales)    │
└──────────────┘  └──────────────┘  └──────────────┘

RESULTADO:
❌ 3 servicios idénticos
❌ 150 GB de almacenamiento duplicado
❌ 3 equipos manteniendo el mismo código
❌ Inconsistencias entre versiones
❌ Costos triplicados
```

---

## DIAGRAMA 2: La Solución (DESPUÉS)

```
┌─────────────────────────────────────────────────────────────┐
│          DESARROLLO CON GOBERNANZA SOA                      │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Developer 1  │  │ Developer 2  │  │ Developer 3  │
│ (Mateo)      │  │ (Julián)     │  │ (Jeidy)      │
└──────────────┘  └──────────────┘  └──────────────┘
        │                │                │
        └────────────────┼────────────────┘
                         ▼
        ┌────────────────────────────────┐
        │   SERVICE REGISTRY API         │
        │   (Puerto 3000)                │
        │                                │
        │  GET /api/services             │
        │  GET /search/:name ← CLAVE     │
        │  POST /api/services            │
        │  PUT /api/services/:id         │
        │  DELETE /api/services/:id      │
        └────────────────┬───────────────┘
                         ▼
        ┌────────────────────────────────┐
        │   services.json                │
        │   Base de Datos Centralizada   │
        │                                │
        │   1 Servicio Tarifas           │
        │   1 Servicio Guías             │
        │   1 Servicio Seguimiento       │
        │   + los que se registren       │
        └────────────────────────────────┘

RESULTADO:
✅ 1 servicio compartido
✅ 50 GB total (no 150 GB)
✅ 1 equipo mantiene el código
✅ Consistencia garantizada
✅ Costos reducidos 67%
```

---

## DIAGRAMA 3: Arquitectura de Capas

```
┌──────────────────────────────────────────────────────────────┐
│                    CLIENTE / FRONTEND                        │
│        (React.js / Vue.js - Interfaz de usuario)             │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │ • Listado de servicios                               │    │
│  │ • Búsqueda de servicios                              │    │
│  │ • Formulario crear/editar servicio                   │    │
│  │ • Visualización de métodos disponibles               │    │
│  └──────────────────────────────────────────────────────┘    │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     │ HTTP/JSON
                     ▼
┌──────────────────────────────────────────────────────────────┐
│           CAPA DE LÓGICA (API REST)                          │
│              Express.js en Node.js                           │
│                 Puerto 3000                                  │
│                                                              │
│  ┌─────────────────┐  ┌──────────────────────────────────┐   │
│  │  ROUTES         │  │  CONTROLLERS                     │   │
│  │ (routes/...)    │  │ (controllers/...)                │   │
│  │                 │  │                                  │   │
│  │ GET /services   │  │ • getAllServices()               │   │
│  │ GET /search/:n  │  │ • getServiceByName()             │   │
│  │ POST /services  │  │ • createService()                │   │
│  │ PUT /services   │  │ • updateService()                │   │
│  │ DELETE /servs   │  │ • deleteService()                │   │
│  └──────┬──────────┘  └──────┬───────────────────────────┘   │
│         │                    │                               │
│         └────────┬───────────┘                               │
│                  ▼                                           │
│         ┌─────────────────────┐                              │
│         │  MODELS             │                              │
│         │ (models/...)        │                              │
│         │                     │                              │
│         │ • ServiceRegistry   │                              │
│         │   - loadServices()  │                              │
│         │   - saveServices()  │                              │
│         │   - validate()      │                              │
│         └────────┬────────────┘                              │
│                  │                                           │
│         ┌────────┼────────────┐                              │
│         │ VALIDACIONES        │                              │
│         │                     │                              │
│         │ • Campos requeridos │                              │
│         │ • No duplicados     │                              │
│         │ • Formato JSON      │                              │
│         │ • UUIDs únicos      │                              │
│         └─────────────────────┘                              │
└─────────────────┬────────────────────────────────────────────┘
                  │
                  │ Read/Write
                  ▼
┌─────────────────────────────────────┐
│              CAPA DE PERSISTENCIA   │
│              Base de Datos          |
└─────────────────────────────────────┘

FLUJO DE DATOS:
1. Cliente hace REQUEST HTTP a ROUTES
2. ROUTES delega a CONTROLLER
3. CONTROLLER valida y busca lógica
4. CONTROLLER usa MODEL para acceder datos
5. MODEL lee/escribe en services.json
6. Response vuelve al cliente en JSON
```

---

## DIAGRAMA 4: Flujo de Prevención de Duplicación

```
ESCENARIO: Developer A quiere crear "Servicio de Alertas"

┌──────────────────────────────────────────────────────────┐
│ Developer A:                                             │
│ "¿Será que ya existe un Servicio de Alertas?"           │
│ "Voy a verificar antes de crear"                        │
└──────────────────────────────────────────────────────────┘

                         ▼

         ┌─────────────────────────────────┐
         │  GET /api/services/search/alertas
         │                                 │
         │  Pregunta al Registry:          │
         │  "¿Existe algún servicio       │
         │   que tenga 'alertas' en      │
         │   el nombre?"                 │
         └──────────────┬──────────────────┘

                        ▼

         ┌─────────────────────────────────┐
         │ SERVICE REGISTRY API             │
         │                                 │
         │ • Busca en services.json       │
         │ • Búsqueda case-insensitive   │
         │ • Busca en nombre/descripción │
         └──────────────┬──────────────────┘

                        ▼

    ┌───────────────────────────────────────┐
    │ RESPUESTA: SÍ EXISTE                  │
    │                                       │
    │ {                                     │
    │   "success": true,                   │
    │   "found": true,                     │
    │   "data": {                          │
    │     "id": "550e8400-...",            │
    │     "name": "Servicio Alertas",      │
    │     "version": "2.1.0",              │
    │     "endpoint": "http://api.../...", │
    │     "owner": "Jeidy",                │
    │     "description": "Envía alertas"   │
    │   }                                   │
    │ }                                     │
    └───────────────────────────────────────┘

                        ▼

┌──────────────────────────────────────────────────────────┐
│ Developer A:                                             │
│ "¡Perfecto! Ya existe, creado por Jeidy"               │
│ "endpoint: http://api.logistica.com/alertas"           │
│ "Voy a reutilizarlo en lugar de crear otro"           │
│                                                         │
│ RESULTADO: ✅ PROBLEMA RESUELTO                        │
│ No hay duplicación                                     │
└──────────────────────────────────────────────────────────┘
```

---

## DIAGRAMA 5: Registro de Nuevo Servicio

```
ESCENARIO: Developer B quiere registrar "Servicio de Facturas"

┌──────────────────────────────────────────────────────────┐
│ Developer B:                                             │
│ "Voy a verificar que no existe"                        │
│ GET /api/services/search/facturas                      │
│ Response: "No encontrado" ✓                            │
│                                                         │
│ "Excelente, voy a registrarlo"                        │
└──────────────────────────────────────────────────────────┘

                         ▼

    ┌──────────────────────────────────────┐
    │ POST /api/services                   │
    │                                      │
    │ BODY:                               │
    │ {                                   │
    │   "name": "Servicio Facturas",     │
    │   "version": "1.0.0",              │
    │   "description": "Genera facturas...",
    │   "endpoint": "http://api.logis...",
    │   "owner": "Developer B",          │
    │   "team": "Equipo Finanzas",       │
    │   "methods": [                     │
    │     {                              │
    │       "name": "generateInvoice",  │
    │       "type": "POST"              │
    │     }                              │
    │   ]                                │
    │ }                                   │
    └──────────────┬───────────────────────┘

                   ▼

    ┌──────────────────────────────────────┐
    │ SERVICE REGISTRY API                 │
    │                                      │
    │ 1. Valida campos requeridos    ✓    │
    │ 2. Busca duplicados            ✓    │
    │ 3. Genera UUID único           ✓    │
    │ 4. Añade timestamps            ✓    │
    │ 5. Guarda en services.json     ✓    │
    └──────────────┬───────────────────────┘

                   ▼

    ┌──────────────────────────────────────┐
    │ RESPONSE: 201 Created                │
    │                                      │
    │ {                                   │
    │   "success": true,                 │
    │   "message": "Servicio registrado",│
    │   "data": {                        │
    │     "id": "550e8400-...",         │
    │     "name": "Servicio Facturas",  │
    │     "createdAt": "2026-04-27..."  │
    │   }                                │
    │ }                                   │
    └──────────────┬───────────────────────┘

                   ▼

┌──────────────────────────────────────────────────────────┐
│ Desde ahora:                                             │
│ ✅ Developer C puede hacer GET /search/facturas         │
│ ✅ Developer C descubre el servicio                     │
│ ✅ Developer C lo reutiliza                            │
│ ✅ Se evita duplicación                                │
└──────────────────────────────────────────────────────────┘
```

---

## DIAGRAMA 6: Patrón SOA Implementado

```
┌────────────────────────────────────────────────────────────────┐
│           PRINCIPIOS SOA EN SERVICE REGISTRY                   │
└────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────┐
│ 1. AUTONOMÍA                    │
│                                 │
│ Cada servicio:                  │
│ • Es independiente              │
│ • Tiene su propio endpoint      │
│ • Es mantenido por un owner     │
│ • Tiene su propia versión       │
│                                 │
│    NO hay acoplamiento          │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ 2. REUTILIZACIÓN                │
│                                 │
│ Servicios disponibles para:     │
│ • Frontend                      │
│ • Otros servicios               │
│ • Aplicaciones externas         │
│ • Integraciones                 │
│                                 │
│    MÁXIMO aprovechamiento       │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ 3. DISCOVERABILIDAD             │
│                                 │
│ Registry proporciona:           │
│ • Búsqueda centralizada         │
│ • Documentación completa        │
│ • Métodos disponibles           │
│ • Owner de contacto             │
│                                 │
│    FÁCIL encontrar servicios    │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ 4. COMPOSICIÓN                  │
│                                 │
│ Servicios pueden:               │
│ • Combinarse entre sí           │
│ • Reutilizar funcionalidad      │
│ • Crear nuevas soluciones       │
│ • Mantener coherencia           │
│                                 │
│    ARQUITECTURA FLEXIBLE        │
└─────────────────────────────────┘
```

---

## DIAGRAMA 7: Endpoints REST Explicados

```
┌────────────────────────────────────────────────────────────────┐
│                    LOS 6 ENDPOINTS                             │
└────────────────────────────────────────────────────────────────┘

1️⃣  GET /api/services
    ├─ PROPÓSITO: Obtener TODOS los servicios
    ├─ MÉTODO HTTP: GET (lectura)
    ├─ PARÁMETROS: Ninguno
    ├─ RESPUESTA: Array de servicios
    ├─ CÓDIGO: 200 OK
    └─ USO: "Quiero ver qué servicios existen"

2️⃣  GET /api/services/search/:name  ⭐ CLAVE
    ├─ PROPÓSITO: BUSCAR si existe un servicio
    ├─ MÉTODO HTTP: GET (lectura)
    ├─ PARÁMETROS: :name (nombre a buscar)
    ├─ RESPUESTA: Servicio encontrado o null
    ├─ CÓDIGO: 200 OK
    └─ USO: "¿Existe un Servicio de X?" → PREVIENE DUPLICACIÓN

3️⃣  GET /api/services/:id
    ├─ PROPÓSITO: Obtener un servicio específico
    ├─ MÉTODO HTTP: GET (lectura)
    ├─ PARÁMETROS: :id (UUID único)
    ├─ RESPUESTA: Servicio encontrado o 404
    ├─ CÓDIGO: 200 OK o 404 Not Found
    └─ USO: "Dame los detalles de este servicio"

4️⃣  POST /api/services
    ├─ PROPÓSITO: REGISTRAR un nuevo servicio
    ├─ MÉTODO HTTP: POST (creación)
    ├─ PARÁMETROS: Body con datos del servicio
    ├─ RESPUESTA: Servicio creado con ID
    ├─ CÓDIGO: 201 Created
    └─ USO: "Voy a registrar mi nuevo servicio"

5️⃣  PUT /api/services/:id
    ├─ PROPÓSITO: ACTUALIZAR un servicio existente
    ├─ MÉTODO HTTP: PUT (actualización)
    ├─ PARÁMETROS: :id + Body con cambios
    ├─ RESPUESTA: Servicio actualizado
    ├─ CÓDIGO: 200 OK
    └─ USO: "Necesito actualizar la versión del servicio"

6️⃣  DELETE /api/services/:id
    ├─ PROPÓSITO: ELIMINAR un servicio obsoleto
    ├─ MÉTODO HTTP: DELETE (eliminación)
    ├─ PARÁMETROS: :id
    ├─ RESPUESTA: Confirmación de eliminación
    ├─ CÓDIGO: 200 OK o 404 Not Found
    └─ USO: "Este servicio ya no se usa"

ESTÁNDARES REST APLICADOS:
✅ GET para lectura (idempotente)
✅ POST para creación (crea recurso nuevo)
✅ PUT para actualización (reemplaza recurso)
✅ DELETE para eliminación
✅ Códigos HTTP correctos (200, 201, 404, 500)
✅ Respuestas en JSON
✅ URLs con sustantivos (/services) no verbos
```

---

## DIAGRAMA 8: Estructura JSON de un Servicio

```
┌────────────────────────────────────────────────────────────────┐
│           ESTRUCTURA DE UN SERVICIO REGISTRADO                 │
└────────────────────────────────────────────────────────────────┘

{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  ↑
  ├─ ID ÚNICO (UUID)
  └─ Generado automáticamente por el Sistema

  "name": "Servicio Cálculo Tarifas",
  ↑
  ├─ IDENTIFICACIÓN
  └─ Nombre descriptivo del servicio

  "version": "1.2.0",
  ↑
  ├─ VERSIONADO
  └─ Semver (1=major, 2=minor, 0=patch)

  "description": "Calcula tarifas de envío según...",
  ↑
  ├─ DOCUMENTACIÓN
  └─ Descripción completa de qué hace

  "endpoint": "http://api.logistica.com/tarifas",
  ↑
  ├─ UBICACIÓN DEL SERVICIO REAL
  └─ Dónde está desplegado el servicio

  "owner": "Julián Zapata",
  ↑
  ├─ RESPONSABLE
  └─ Quién mantiene y soporta el servicio

  "team": "Equipo Logística",
  ↑
  ├─ EQUIPO
  └─ Equipo desarrollador

  "status": "active",
  ↑
  ├─ ESTADO
  ├─ active: en uso
  ├─ beta: en pruebas
  ├─ deprecated: no usar
  └─ inactive: descontinuado

  "methods": [
    {
      "name": "calculateTariff",
      "type": "POST",
      "description": "Calcula la tarifa de envío",
      "request": {
        "origin": "string (ciudad)",
        "destination": "string (ciudad)",
        "weight": "number (kg)",
        "serviceType": "string (standard|express|cargo)"
      },
      "response": {
        "tariff": "number",
        "currency": "string (COP)",
        "estimatedDays": "number"
      }
    }
    ↑
    ├─ MÉTODOS DISPONIBLES
    ├─ Documentación de cada endpoint del servicio
    └─ Request/Response esperados
  ],

  "documentation": "https://confluence.com/tarifas",
  ↑
  ├─ DOCUMENTACIÓN EXTERNA
  └─ Link a documentación completa

  "createdAt": "2026-04-08T10:30:00Z",
  ↑
  ├─ AUDITORÍA
  └─ Cuándo se creó (ISO 8601)

  "updatedAt": "2026-04-27T14:30:00Z"
  ↑
  ├─ AUDITORÍA
  └─ Última modificación
}

CAMPOS OBLIGATORIOS:
✅ name
✅ version
✅ description
✅ endpoint
✅ owner

CAMPOS OPCIONALES:
✓ team
✓ methods
✓ documentation
✓ status
```

---

## DIAGRAMA 9: Flujo de Validación (Backend)

```
┌─────────────────────────────────────────────────────────────┐
│          POST /api/services (Crear nuevo servicio)          │
└─────────────────────────────────────────────────────────────┘

                    REQUEST
                       ▼
         ┌──────────────────────────────┐
         │  ¿Existen CAMPOS REQUERIDOS? │
         │  ✓ name                      │
         │  ✓ version                   │
         │  ✓ description               │
         │  ✓ endpoint                  │
         │  ✓ owner                     │
         └──────────┬───────────────────┘
                    │
                    ▼
              ¿SÍ? → Continuar
              ¿NO? → ERROR 400 Bad Request

         ┌──────────────────────────────┐
         │ ¿Es el FORMATO válido?       │
         │ ✓ name es string             │
         │ ✓ version es string (X.Y.Z)  │
         │ ✓ endpoint es URL válida     │
         └──────────┬───────────────────┘
                    │
                    ▼
              ¿SÍ? → Continuar
              ¿NO? → ERROR 400 Bad Request

         ┌──────────────────────────────┐
         │ ¿YA EXISTE un servicio       │
         │  con este NOMBRE?            │
         │ (búsqueda case-insensitive)  │
         └──────────┬───────────────────┘
                    │
                    ▼
              ¿SÍ? → ERROR 409 Conflict
              ¿NO? → Continuar

         ┌──────────────────────────────┐
         │ ✓ GENERAR UUID único         │
         │ ✓ AÑADIR timestamps          │
         │ ✓ CREAR el objeto en memoria │
         │ ✓ GUARDAR en services.json   │
         └──────────┬───────────────────┘
                    │
                    ▼
                 RESPONSE
            201 Created
         {
           "success": true,
           "message": "Servicio registrado",
           "data": {...}
         }
```

---

Estos diagramas puedes:

- 📸 Tomar screenshots y agregarlos al documento Word
- 🎬 Mostrarlos en el video con narración
- 📊 Incluir en diapositivas de presentación
- 📋 Usar como referencia para explicar conceptos
