# ⚡ Guía Rápida - Instalación y Ejecución

## 1️⃣ REQUISITOS

- **Node.js** (v14 o superior) - [Descargar](https://nodejs.org)
- **npm** (incluido con Node.js)
- **Postman** (para probar API) - [Descargar](https://www.postman.com/downloads)

---

## 2️⃣ INSTALACIÓN (5 minutos)

### Windows

```bash
# 1. Abrir CMD o PowerShell

# 2. Navegar a la carpeta del proyecto
cd C:\ruta\a\service-registry-api

# 3. Instalar dependencias
npm install

# 4. Ejecutar el servidor
npm start

# Resultado esperado:
# ╔══════════════════════════════════════════════════════════════╗
# ║         SERVICE REGISTRY API - INICIADO CORRECTAMENTE        ║
# ╚══════════════════════════════════════════════════════════════╝
```

### Mac / Linux

```bash
# 1. Abrir terminal

# 2. Navegar a la carpeta del proyecto
cd /ruta/a/service-registry-api

# 3. Instalar dependencias
npm install

# 4. Ejecutar el servidor
npm start
```

---

## 3️⃣ VERIFICAR QUE FUNCIONA

Abre tu navegador y ve a:

```
http://localhost:3000
```

**Deberías ver:**
```json
{
  "message": "Service Registry API - Registro Centralizado de Servicios SOA",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

---

## 4️⃣ PRUEBAS RÁPIDAS EN POSTMAN

### Test 1: Obtener todos los servicios

```
GET http://localhost:3000/api/services
```

Click en **Send** → Deberías ver 3 servicios de ejemplo

### Test 2: Buscar un servicio

```
GET http://localhost:3000/api/services/search/tarifas
```

Click en **Send** → Encontrará el servicio de tarifas

### Test 3: Registrar nuevo servicio

```
POST http://localhost:3000/api/services
Content-Type: application/json

Body (JSON):
{
  "name": "Servicio Notificaciones",
  "version": "1.0.0",
  "description": "Envía notificaciones a clientes",
  "endpoint": "http://api.logistica.com/notificaciones",
  "owner": "Tu Nombre",
  "team": "Equipo Logística",
  "status": "active"
}
```

Click en **Send** → Deberías recibir confirmación 201 Created

---

## 5️⃣ ESTRUCTURA DE CARPETAS

```
service-registry-api/
├── src/
│   ├── index.js                    ← SERVIDOR PRINCIPAL
│   ├── controllers/
│   │   └── serviceController.js    ← LÓGICA (CRUD)
│   ├── models/
│   │   └── serviceModel.js         ← ACCESO A DATOS
│   └── routes/
│       └── services.js             ← ENDPOINTS HTTP
├── data/
│   └── services.json               ← BASE DE DATOS (servicios)
├── docs/
│   ├── ARQUITECTURA.md             ← Diagramas
│   └── postman-examples.md         ← Ejemplos Postman
├── README.md                       ← Documentación
├── package.json                    ← Dependencias
└── INSTALL.md                      ← Este archivo
```

---

## 6️⃣ ARCHIVOS IMPORTANTES

| Archivo | Propósito |
|---------|-----------|
| `src/index.js` | Inicia Express y configura el servidor |
| `src/routes/services.js` | Define los 6 endpoints de la API |
| `src/controllers/serviceController.js` | Lógica CRUD (crear, leer, actualizar, eliminar) |
| `src/models/serviceModel.js` | Acceso a services.json |
| `data/services.json` | Base de datos (servicios guardados) |
| `README.md` | Documentación de endpoints |

---

## 7️⃣ ENDPOINT RÁPIDO (Copiar y Pegar)

### Obtener todos los servicios
```bash
curl http://localhost:3000/api/services
```

### Buscar servicio
```bash
curl http://localhost:3000/api/services/search/tarifas
```

### Registrar nuevo servicio
```bash
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nuevo Servicio",
    "version": "1.0.0",
    "endpoint": "http://api.logistica.com/nuevo",
    "owner": "Tu Nombre",
    "team": "Equipo"
  }'
```

---

## 8️⃣ SOLUCIONAR PROBLEMAS

### Problema: "El puerto 3000 ya está en uso"
```bash
# Cambiar puerto en index.js
const PORT = 3001; // Cambiar a otro puerto

# O terminar proceso usando puerto 3000:
# Windows: 
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :3000
kill -9 <PID>
```

### Problema: "npm: command not found"
- Instalar Node.js desde https://nodejs.org
- Reiniciar terminal

### Problema: "Cannot find module 'express'"
```bash
# Reinstalar dependencias
rm -rf node_modules
npm install
```

---

## 9️⃣ ¿CÓMO PRESENTAR?

Para la **demostración en video (5 minutos)**:

```
1. (0:00-0:30) Mostrar el problema
   "Había 3 servicios de tarifas duplicados"

2. (0:30-1:00) Mostrar la solución
   "Service Registry centraliza todos los servicios"

3. (1:00-2:00) Demostrar buscando un servicio
   GET /api/services/search/tarifas
   → Muestra el servicio existente
   → "Evita crear duplicados"

4. (2:00-3:00) Registrar un nuevo servicio
   POST /api/services
   → Confirma que se registró

5. (3:00-5:00) Buscar el nuevo servicio
   GET /api/services/search/<nombre>
   → Aparece en el listado
   → "Ahora cualquiera puede encontrarlo"

CONCLUSIÓN: "Problema resuelto ✅"
```

---

## 🔟 SIGUIENTE PASO

Una vez que funcione:

1. Abre las notas sobre la **Entrega 2** en documento Word
2. Agrega **screenshots de Postman** mostrando:
   - GET /api/services (todos los servicios)
   - GET /api/services/search/:name (búsqueda)
   - POST /api/services (crear nuevo)
3. Describe brevemente cada operación
4. Listo para enviar ✅

---

## ❓ PREGUNTAS FRECUENTES

**¿Dónde se guardan los servicios?**
En `data/services.json`

**¿Cómo cambiar los datos?**
Edita directamente `data/services.json` o usa los endpoints

**¿Puedo agregar más campos?**
Sí, modifica `serviceModel.js`

**¿Puedo usar base de datos real?**
Sí, en `serviceModel.js` reemplaza JSON por MongoDB/PostgreSQL

**¿Necesito autenticación?**
No para esta entrega, pero se puede agregar en futuro

---

**¡Listo! El servidor está corriendo. Ahora prueba los endpoints en Postman.** 🚀
