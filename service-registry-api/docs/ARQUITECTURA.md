# Diagrama de Arquitectura - Service Registry

## 🏗️ Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                     EQUIPO DE DESARROLLO                        │
│                                                                 │
│  Developer 1          Developer 2          Developer 3          │
│  (Mateo)              (Julián)             (Jeidy)              │
└────────────┬──────────────┬──────────────────┬──────────────────┘
             │              │                  │
             └──────────────┼──────────────────┘
                            │
                    ┌───────▼──────────┐
                    │ Service Registry │◄─── SOLUCIÓN AL PROBLEMA
                    │      API REST    │
                    └───────┬──────────┘
                            │
                ┌───────────┼───────────┐
                │           │           │
        ┌───────▼──┐  ┌─────▼────┐  ┌──▼────────┐
        │ Registro │  │ Búsqueda │  │Actualizar │
        │  Nuevo   │  │Existente │  │ Versiones │
        │ Servicio │  │ Servicio │  │           │
        └──────────┘  └──────────┘  └───────────┘
                            │
                    ┌───────▼──────────┐
                    │ services.json    │
                    │  (Base de Datos) │
                    └──────────────────┘
```

---

## 🔄 Flujo del Problema → Solución

### ANTES (❌ Con redundancia)

```
Developer 1: "¿Existe un servicio de tarifas?"
Developer 2: "No sé, voy a crear uno nuevo"
Developer 3: "Yo también voy a crear uno"

RESULTADO: 3 servicios iguales, caos total ❌
```

### DESPUÉS (✅ Con Service Registry)

```
Developer 1: Consulta el registro
             GET /api/services/search/tarifas
             ↓
             RESPUESTA: "Sí existe"
             endpoint: http://api.logistica.com/tarifas
             owner: Julián Zapata
             ↓
Developer 1: "Lo uso en lugar de crear otro" ✅

RESULTADO: Un único servicio, reutilización ✅
```

---

## 📊 Estructura de un Servicio Registrado

```json
{
  "id": "uuid-único",
  "name": "Servicio Cálculo Tarifas",

  IDENTIFICACIÓN:
  ├─ version: "1.0.0"
  ├─ owner: "Julián Zapata"
  ├─ team: "Equipo Logística"
  └─ status: "active"

  UBICACIÓN:
  ├─ endpoint: "http://api.logistica.com/tarifas"
  └─ documentation: "https://confluence.com/tarifas"

  DOCUMENTACIÓN:
  ├─ description: "Calcula tarifas de envío"
  └─ methods: [
       {
         "name": "calculateTariff",
         "type": "POST",
         "request": { ... },
         "response": { ... }
       }
     ]

  AUDITORÍA:
  ├─ createdAt: "2026-04-08T10:30:00Z"
  └─ updatedAt: "2026-04-08T10:30:00Z"
}
```

---

## 🎯 Componentes de la Solución

### 1. Controller (Lógica de negocio)

```
serviceController.js
├─ getAllServices()      → Lista todos los servicios
├─ getServiceById()      → Busca por ID
├─ getServiceByName()    → Busca por nombre (PREVIENE REDUNDANCIA)
├─ createService()       → Registra nuevo servicio
├─ updateService()       → Actualiza versiones
└─ deleteService()       → Elimina servicios obsoletos
```

### 2. Model (Persistencia)

```
serviceModel.js
└─ ServiceRegistry (clase)
   ├─ Leer desde services.json
   ├─ Escribir cambios
   ├─ Validar duplicados
   └─ Mantener consistencia
```

### 3. Routes (Endpoints HTTP)

```
/api/services                    GET    → Todos
/api/services/:id               GET    → Por ID
/api/services/search/:name      GET    → Buscar (PREVIENE REDUNDANCIA)
/api/services                   POST   → Crear
/api/services/:id               PUT    → Actualizar
/api/services/:id               DELETE → Eliminar
```

### 4. Data (Base de datos)

```
services.json
└─ Array JSON con todos los servicios registrados
   ├─ Lectura rápida
   ├─ Fácil de visualizar
   └─ Escalable a PostgreSQL/MongoDB
```

---

## 🔐 Validaciones Implementadas

### ✅ Prevención de Redundancia

```javascript
// Al crear un servicio, valida:
if (servicioExisteConMismoNombreYVersion) {
  throw new Error('Servicio ya existe, usa el existente');
}

// Resultado: Solo existe UNA versión de cada servicio
```

### ✅ Búsqueda Case-Insensitive

```javascript
// Búsquedas flexibles:
GET /api/services/search/tarifas     ✅ Encuentra
GET /api/services/search/TARIFAS     ✅ Encuentra
GET /api/services/search/Tarif       ✅ Encuentra (parcial)
GET /api/services/search/tari         ✅ Encuentra (parcial)
```

### ✅ Documentación Obligatoria

```javascript
// Campos obligatorios al registrar:
- name          (nombre del servicio)
- version       (versionamiento semántico)
- endpoint      (dónde acceder)
- owner         (quién lo mantiene)

// Campos opcionales pero recomendados:
- methods       (documentar endpoints)
- documentation (URL de wiki)
```

---

## 📈 Escalabilidad Futura

### Fase 1 (Actual): JSON File ✅

```
✓ Rápido de implementar
✓ No requiere setup BD
✓ Pruebas en desarrollo
```

### Fase 2: Base de Datos Real

```
const db = require('mongodb');
// Mismo código, diferente backend
```

### Fase 3: Caché + Mensajería

```
const redis = require('redis');
const amqp = require('amqplib');
// Notificaciones en tiempo real
```

---

## 🎬 Caso de Uso: Búsqueda Antes de Crear

### Escenario: Developer Julián quiere crear servicio de tarifas

```
PASO 1: Busca si existe
┌──────────────────────────────────────────────────────────┐
│ GET /api/services/search/tarifas                         │
│                                                          │
│ RESPONSE:                                                │
│ {                                                        │
│   "count": 1,                                            │
│   "data": [{                                             │
│     "name": "Servicio Cálculo Tarifas",                 │
│     "version": "1.0.0",                                 │
│     "owner": "Julián Zapata",                           │
│     "endpoint": "http://api.logistica.com/tarifas",     │
│     ...                                                  │
│   }]                                                     │
│ }                                                        │
└──────────────────────────────────────────────────────────┘

PASO 2: Conclusión
✅ "El servicio YA EXISTE"
✅ "Lo reutilizo en lugar de crear otro"
✅ "Se previene redundancia"

BENEFICIO:
❌ No se crea servicio duplicado
✅ Se reutiliza el existente
✅ Se mantiene consistencia
✅ Se reduce complejidad
```

---

## 📊 Impacto de la Solución


| Métrica                     | ANTES              | DESPUÉS     |
| --------------------------- | ------------------ | ----------- |
| Servicios duplicados        | 3+                 | 0           |
| Documentación centralizada  | No                 | Sí          |
| Tiempo para buscar servicio | 30 min (preguntar) | 2 seg (API) |
| Reutilización               | Baja               | Alta        |
| Mantenimiento               | Difícil            | Fácil       |
| Gobernanza SOA              | Nula               | Establecida |


---

## 🚀 Próximas Mejoras Sugeridas

1. **Autenticación JWT** → Solo developers registrados pueden crear
2. **Versionamiento automático** → Historial completo de cambios
3. **WebHooks** → Notificaciones cuando se registra nuevo servicio
4. **Rate limiting** → Evitar abuso de API
5. **Validación de endpoints** → Verificar que el endpoint realmente exista
6. **SLA tracking** → Monitorear uptime de cada servicio
7. **Analytics** → Ver qué servicios se usan más

