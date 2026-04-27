# 🎬 GUIÓN DEL VIDEO - ENTREGA FINAL (7 minutos)

---

## 📍 INTRODUCCIÓN (30 segundos)

```
[PANTALLA: Título "Service Registry API - Entrega Final"]

NARRACIÓN:
"Hola, soy [Tu nombre]. Les presentamos la solución final de
arquitectura de software: Service Registry API.

El problema que resolvemos es simple pero crítico: ¿Cómo evitar
que múltiples desarrolladores creen servicios duplicados?

La respuesta es a través de un registro centralizado de servicios."

[TRANSICIÓN]
```

---

## 🔴 ACTO 1: DEFINICIÓN DEL PROBLEMA (1 minuto)

### ESCENA 1.1: El Problema

```
[PANTALLA: Diagrama "ANTES vs DESPUÉS"]

NARRACIÓN:
"Imagina que en tu empresa hay 3 equipos de desarrollo.
Cada uno trabaja independientemente."

[MOSTRAR PANTALLA CON 3 DESARROLLADORES]

"Develo 1: ¿Existe un servicio para calcular tarifas de envío?"
"Nadie responde..."

"Dev 1: Voy a crear uno."
"Dev 2: Voy a crear uno también."
"Dev 3: Yo también."

[MOSTRAR 3 SERVICIOS IDÉNTICOS]

RESULTADO:
❌ 3 servicios iguales
❌ 3 bases de datos duplicadas
❌ 3 códigos a mantener
❌ 3 veces el costo de infraestructura

PROBLEMA IDENTIFICADO: REDUNDANCIA DE SERVICIOS"

[TRANSICIÓN A SOLUCIÓN]
```

---

## 🟢 ACTO 2: DISEÑO DE LA ARQUITECTURA (2.5 minutos)

### ESCENA 2.1: Arquitectura de 3 Capas

```
[PANTALLA: Mostrar diagrama de capas]

NARRACIÓN:
"La solución se basa en tres capas bien definidas:

CAPA 1 - PRESENTACIÓN (Frontend)
├─ React o Vue.js
├─ Interfaz de usuario
└─ Consumidor de la API

CAPA 2 - LÓGICA (API REST)
├─ Express.js en Node.js
├─ 6 endpoints funcionales
├─ Validación de datos
└─ Búsqueda de servicios

CAPA 3 - PERSISTENCIA (Base de Datos)
├─ services.json (JSON simple)
├─ Escalable a MongoDB
└─ Registro de todos los servicios"

[MOSTRAR CÓDIGO EN IDE]
```

### ESCENA 2.2: Endpoints de la API

```
[PANTALLA: Mostrar los 6 endpoints]

NARRACIÓN:
"Para evitar duplicación, implementamos 6 endpoints REST:

1. GET /api/services
   └─ Obtiene TODOS los servicios registrados

2. GET /api/services/search/:name ← CLAVE PARA EVITAR DUPLICACIÓN
   └─ Busca si un servicio ya existe

3. GET /api/services/:id
   └─ Obtiene un servicio específico por ID

4. POST /api/services
   └─ Registra un NUEVO servicio

5. PUT /api/services/:id
   └─ Actualiza un servicio existente

6. DELETE /api/services/:id
   └─ Elimina un servicio obsoleto"

[MOSTRAR TABLA CON LOS ENDPOINTS]
```

### ESCENA 2.3: Estructura MVC

```
[PANTALLA: Mostrar carpeta src/ en VS Code]

NARRACIÓN:
"Usamos patrón MVC profesional:

📁 routes/services.js
   └─ Define los endpoints REST

📁 controllers/serviceController.js
   └─ Contiene la lógica de negocio
   └─ Valida campos
   └─ Busca duplicados
   └─ Maneja errores

📁 models/serviceModel.js
   └─ Accede a la base de datos
   └─ Lee/escribe en services.json
   └─ Mantiene consistencia

📁 data/services.json
   └─ Base de datos con servicios registrados"

[MOSTRAR ARCHIVOS FÍSICAMENTE EN PANTALLA]
```

---

## 🔵 ACTO 3: CÓMO SE CONSUMEN LOS SERVICIOS (2.5 minutos)

### ESCENA 3.1: Instalar y Ejecutar

```
[PANTALLA: Terminal]

NARRACIÓN:
"Primero, vamos a ejecutar la aplicación:

Paso 1: Abrimos terminal en la carpeta del proyecto
Paso 2: npm install (instala dependencias)
Paso 3: npm start (inicia el servidor)

RESULTADO: Servidor corriendo en http://localhost:3000"

[ESCRIBIR EN TERMINAL]
$ cd service-registry-api
$ npm install
$ npm start

✅ Service Registry API corriendo en puerto 3000
```

### ESCENA 3.2: Demostración en Postman (IMPORTANTE - El consumo de servicios)

```
[PANTALLA: Abrir Postman]

NARRACIÓN:
"Ahora vamos a ver cómo se consumen los servicios en Postman.
Este es el punto clave para evitar duplicación."

--- DEMO 1: VER TODOS LOS SERVICIOS ---

[HACER CLICK EN REQUEST]
GET http://localhost:3000/api/services

RESPUESTA:
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Servicio Guías",
      "version": "1.0.0",
      "endpoint": "http://api.logistica.com/guias",
      "owner": "Mateo Rivera",
      "status": "active"
    },
    {
      "name": "Servicio Cálculo Tarifas",
      "owner": "Julián Zapata"
    },
    {
      "name": "Servicio Seguimiento",
      "owner": "Jeidy"
    }
  ]
}

NARRACIÓN:
"Aquí vemos los 3 servicios disponibles. Cualquier developer
puede consultar esta lista."
```

```
--- DEMO 2: BUSCAR ANTES DE CREAR (PREVENCIÓN DE DUPLICACIÓN) ---

[HACER CLICK EN OTRA REQUEST]
GET http://localhost:3000/api/services/search/tarifas

RESPUESTA:
{
  "success": true,
  "found": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Servicio Cálculo Tarifas",
    "version": "1.0.0",
    "description": "Calcula las tarifas de envío",
    "endpoint": "http://api.logistica.com/tarifas",
    "owner": "Julián Zapata"
  }
}

NARRACIÓN:
"ESTO ES CRUCIAL: Un developer busca 'tarifas' ANTES de crear
un nuevo servicio.

El sistema responde: 'Ya existe, creado por Julián'

Resultado: El developer REUTILIZA el servicio existente
en lugar de crear uno nuevo. ✅

Esto previene redundancia."
```

```
--- DEMO 3: REGISTRAR NUEVO SERVICIO ---

[HACER CLICK EN POST]
POST http://localhost:3000/api/services

BODY:
{
  "name": "Servicio Notificaciones",
  "version": "1.0.0",
  "description": "Envía notificaciones por email y SMS",
  "endpoint": "http://api.logistica.com/notifications",
  "owner": "María García",
  "team": "Equipo Alertas",
  "status": "active",
  "methods": [
    {
      "name": "sendNotification",
      "type": "POST",
      "description": "Envía una notificación"
    }
  ]
}

RESPUESTA (201 Created):
{
  "success": true,
  "message": "Servicio registrado exitosamente",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "name": "Servicio Notificaciones",
    "version": "1.0.0",
    ...
    "createdAt": "2026-04-27T14:30:00Z"
  }
}

NARRACIÓN:
"Un nuevo servicio se registra. Ahora está disponible
para todo el equipo.

Cuando otro developer haga GET /search/notificaciones,
verá que ya existe. ✅"
```

### ESCENA 3.3: Mostrar Frontend Consumiendo la API

```
[PANTALLA: Abrir navegador en http://localhost:3000]

NARRACIÓN:
"Aquí vemos el frontend consumiendo la API.

Muestra:
✅ Lista de todos los servicios registrados
✅ Búsqueda en tiempo real
✅ Botón para crear nuevo servicio
✅ Botones para editar y eliminar"

[NAVEGAR POR LA INTERFAZ]
- Mostrar lista de servicios
- Usar búsqueda (filtrar por nombre)
- Click en "Crear Nuevo Servicio"
- Mostrar formulario
- Llenar datos
- Click "Registrar"
- Ver nuevo servicio en la lista
```

### ESCENA 3.4: Mostrar services.json

```
[PANTALLA: Abrir data/services.json en editor]

NARRACIÓN:
"Aquí vemos la base de datos en formato JSON.
Es simple pero funcional.

Contiene:
- ID único para cada servicio
- Nombre y versión
- Descripción completa
- Endpoint donde se encuentra el servicio real
- Owner (quién lo mantiene)
- Métodos disponibles (documentación)
- Timestamps de auditoría"

[MOSTRAR ESTRUCTURA JSON]
```

---

## 🎯 ACTO 4: FLUJO COMPLETO (1 minuto)

```
[PANTALLA: Diagrama del flujo]

NARRACIÓN:
"Resumiendo, el flujo es así:

PASO 1: Developer A necesita un servicio
        └─ Hace GET /api/services/search/tarifas

PASO 2: Registry responde
        └─ 'Existe, endpoint: http://api.logistica.com/tarifas'

PASO 3: Developer A reutiliza
        └─ Integra ese endpoint en su sistema

PASO 4: Resultado
        ✅ NO hay duplicación
        ✅ Menos código
        ✅ Menos infraestructura
        ✅ Más eficiencia"

[MOSTRAR DIAGRAMA VISUAL]
```

---

## ✨ CONCLUSIÓN (30 segundos)

```
[PANTALLA: Slide de conclusión]

NARRACIÓN:
"Service Registry API soluciona el problema de redundancia mediante:

✅ Registro centralizado de servicios
✅ API REST simple y profesional
✅ Búsqueda que previene duplicación
✅ Documentación obligatoria
✅ Gobernanza SOA establecida

Arquitectura escalable que puede crecer de JSON a MongoDB,
agregar autenticación, métricas, etc.

Gracias por su atención."

[PANTALLA: Título final]
"Service Registry API - Entrega Final - Abril 2026"
```

---

## 📋 CHECKLIST PARA GRABAR

### Antes de grabar:
- [ ] Asegurar que el servidor está corriendo en puerto 3000
- [ ] Tener Postman abierto con las requests preparadas
- [ ] Tener terminal visible
- [ ] Tener navegador en http://localhost:3000
- [ ] Tener VS Code abierto con la estructura visible
- [ ] Silenciar notificaciones del sistema
- [ ] Revisar micrófono y audio

### Durante la grabación:
- [ ] Hablar claro y pausadamente
- [ ] Mostrar cada endpoint funcionando
- [ ] Mencionar timestamps en el video (ej: "En 2:30, podemos ver...")
- [ ] Hacer zoom en partes importantes de código
- [ ] Evitar velocidad rápida en las demostraciones

### Después de grabar:
- [ ] Revisar video completo
- [ ] Verificar calidad de audio
- [ ] Verificar que se ve bien el código
- [ ] Añadir títulos/subtítulos si es necesario
- [ ] Exportar en formato MP4

---

## ⏱️ TIMING RECOMENDADO

- **Introducción**: 0:00 - 0:30
- **Problema**: 0:30 - 1:30
- **Arquitectura**: 1:30 - 4:00
- **Consumo de servicios**: 4:00 - 6:30
- **Flujo completo**: 6:30 - 7:00
- **Conclusión**: 7:00 - 7:30

**Total**: 7 minutos y 30 segundos
