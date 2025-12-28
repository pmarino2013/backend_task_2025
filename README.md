# Documentación de la Aplicación Node.js - Servidor de Tareas

Esta aplicación es un servidor backend simple construido con Node.js y Express.js, que maneja tareas (tasks) utilizando una base de datos MongoDB. Está diseñada para principiantes en backend, mostrando conceptos básicos como rutas, controladores, modelos, middleware y conexión a base de datos.

## Estructura del Proyecto

El proyecto sigue una estructura modular típica en aplicaciones Express:

```
node-server/
├── index.js                 # Punto de entrada principal (servidor básico)
├── package.json             # Configuración del proyecto y dependencias
├── public/
│   └── index.html          # Página web estática
└── src/
    ├── app.js              # Configuración principal de la aplicación
    ├── config/
    │   └── db.js           # Conexión a la base de datos MongoDB
    ├── controllers/
    │   └── taskControllers.js  # Lógica de negocio para tareas
    ├── middleware/
    │   └── validator.js    # Middleware para validación de datos
    ├── models/
    │   └── task.js         # Esquema de datos para tareas
    └── routes/
        └── taskRoutes.js   # Definición de rutas API para tareas
```

## Explicación de Cada Archivo

### 1. `index.js` (Raíz)

Este es el archivo principal que inicia el servidor. Contiene un ejemplo básico de servidor HTTP (comentado) y una implementación simple con Express.js.

**Funcionalidad:**

- Crea una aplicación Express
- Configura middleware para parsear JSON y servir archivos estáticos
- Define rutas básicas: GET, POST, PUT, DELETE
- Inicia el servidor en el puerto 4005

**Conceptos clave:**

- **Express.js**: Framework web para Node.js que simplifica la creación de servidores
- **Middleware**: Funciones que procesan las solicitudes antes de llegar a las rutas
- **Rutas HTTP**: Métodos como GET (obtener), POST (crear), PUT (actualizar), DELETE (eliminar)

### 2. `package.json`

Archivo de configuración del proyecto que contiene información sobre dependencias, scripts y metadatos.

**Dependencias principales:**

- `express`: Framework web
- `express-validator`: Para validar datos de entrada
- `mongoose`: ODM (Object Document Mapper) para MongoDB

**Scripts:**

- `dev`: Ejecuta `src/app.js` con watch mode y variables de entorno

**Conceptos clave:**

- **Módulos ES6**: El proyecto usa `"type": "module"` para sintaxis moderna de import/export
- **Scripts npm**: Comandos personalizados para ejecutar el proyecto

### 3. `public/index.html`

Página web estática que se sirve desde el servidor. Es una página HTML básica que se puede acceder desde el navegador.

**Funcionalidad:**

- Muestra un mensaje de bienvenida
- Contiene un formulario básico (sin funcionalidad completa)

**Conceptos clave:**

- **Archivos estáticos**: Express puede servir archivos HTML, CSS, JS directamente
- **Middleware `express.static`**: Habilita la carpeta `public` para acceso web

### 4. `src/app.js`

Archivo principal de configuración de la aplicación Express en la carpeta `src`.

**Funcionalidad:**

- Importa rutas de tareas y configuración de base de datos
- Configura middleware para parsear JSON
- Monta las rutas en `/api/tasks`
- Conecta a la base de datos y inicia el servidor

**Conceptos clave:**

- **Separación de responsabilidades**: La lógica se divide en diferentes archivos
- **Variables de entorno**: Usa `process.env.PORT` para el puerto
- **Conexión asíncrona**: Espera la conexión a DB antes de iniciar el servidor

### 5. `src/config/db.js`

Maneja la conexión a la base de datos MongoDB usando Mongoose.

**Funcionalidad:**

- Define la URI de conexión desde variables de entorno
- Establece conexión asíncrona con manejo de errores
- Exporta la función `dbConnect` para uso en otros archivos

**Conceptos clave:**

- **MongoDB**: Base de datos NoSQL
- **Mongoose**: Librería que facilita el trabajo con MongoDB en Node.js
- **Variables de entorno**: Almacenan información sensible como URLs de conexión

### 6. `src/models/task.js`

Define la estructura de datos para las tareas usando esquemas de Mongoose.

**Esquema de Task:**

- `title`: String requerido (título de la tarea)
- `description`: String opcional (descripción)
- `completed`: Boolean (si está completada, por defecto false)
- `createdAt`: Date (fecha de creación automática)

**Conceptos clave:**

- **Modelos**: Representan las entidades de datos
- **Esquemas**: Definen la estructura y validaciones de los datos
- **Mongoose Schema**: Sintaxis para definir modelos de MongoDB

### 7. `src/controllers/taskControllers.js`

Contiene la lógica de negocio para manejar las operaciones CRUD de tareas.

**Funciones:**

- `getTask`: Obtiene todas las tareas de la base de datos
- `createTask`: Crea una nueva tarea con los datos del request
- `deleteTask`: Elimina una tarea por su ID

**Conceptos clave:**

- **Controladores**: Separan la lógica de negocio de las rutas
- **Operaciones CRUD**: Create, Read, Update, Delete
- **Manejo de errores**: Try/catch para capturar errores de base de datos
- **Códigos HTTP**: 200 (OK), 201 (Created), 500 (Internal Server Error)

### 8. `src/routes/taskRoutes.js`

Define las rutas de la API para las tareas y conecta con los controladores.

**Rutas:**

- `GET /api/tasks`: Obtener todas las tareas
- `POST /api/tasks`: Crear nueva tarea (con validación)
- `DELETE /api/tasks/:id`: Eliminar tarea por ID (con validación)

**Conceptos clave:**

- **Router de Express**: Organiza rutas relacionadas
- **Validación**: Usa `express-validator` para validar datos de entrada
- **Parámetros de ruta**: `:id` captura el ID de la URL

### 9. `src/middleware/validator.js`

Middleware personalizado para validar datos usando express-validator.

**Funcionalidad:**

- Verifica si hay errores de validación en la solicitud
- Si hay errores, los devuelve como respuesta JSON
- Si no hay errores, continúa con el siguiente middleware/controlador

**Conceptos clave:**

- **Middleware**: Funciones intermedias en el flujo de solicitud
- **Validación**: Asegura que los datos cumplan ciertos criterios
- **express-validator**: Librería para validar y sanitizar datos

## Cómo Ejecutar la Aplicación

1. **Instalar dependencias:**

   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   Crear un archivo `.env` con:

   ```
   PORT=4005
   MONGO_URI=mongodb://localhost:27017/tu_base_de_datos
   ```

3. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

## Conceptos de Backend Aprendidos

Esta aplicación introduce conceptos fundamentales del desarrollo backend:

- **Arquitectura MVC**: Modelos (datos), Vistas (no aplicable aquí), Controladores (lógica)
- **API REST**: Interfaz para comunicación cliente-servidor
- **Base de datos NoSQL**: MongoDB con Mongoose
- **Validación de datos**: Asegurar integridad de la información
- **Middleware**: Procesamiento intermedio de solicitudes
- **Módulos y separación de código**: Organización del proyecto
- **Manejo de errores**: Respuestas apropiadas ante fallos
- **Variables de entorno**: Configuración segura

¡Esta es una base sólida para construir aplicaciones backend más complejas!
