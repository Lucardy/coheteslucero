# Estructura Tienda - React + Vite

Aplicación de tienda online desarrollada con React y Vite, con backend en PHP.

## 🚀 Características

- **Frontend**: React + Vite
- **Backend**: PHP con MySQL
- **Autenticación**: Sesiones PHP seguras (cookie HttpOnly, SameSite=Lax)
- **Gestión de productos**: CRUD completo
- **Carrito de compras**: Funcionalidad completa
- **Responsive Design**: Adaptado a móviles y tablets

## 📁 Estructura del Proyecto

```
coheteslucero/
├── api/                    # Backend PHP
│   ├── config/            # Configuración de base de datos
│   ├── controllers/       # Controladores
│   ├── endpoints/         # Endpoints de la API
│   ├── models/           # Modelos de datos
│   └── utils/            # Utilidades
├── src/
│   ├── Components/       # Componentes React
│   ├── context/          # Contextos de React
│   ├── hooks/            # Hooks personalizados
│   ├── services/         # Servicios de API
│   ├── config/           # Configuración centralizada
│   └── Pages/            # Páginas de la aplicación
└── public/               # Archivos estáticos
```

## ⚙️ Configuración

### 1. Variables de Entorno

Copia el archivo `env.example` a `.env` y configura las variables:

```bash
cp env.example .env
```

Edita el archivo `.env`:

```env
# Configuración del Frontend
VITE_API_URL=http://localhost/coheteslucero/api
VITE_BASENAME=/coheteslucero

# Configuración del Backend (opcional, para producción)
APP_ENV=development
BASE_URL=http://localhost/coheteslucero
API_URL=http://localhost/coheteslucero/api
ALLOWED_ORIGINS=http://localhost:5173,http://localhost/coheteslucero

# Configuración de Base de Datos (opcional, para producción)
DB_HOST=localhost
DB_NAME=tiendadeprueba
DB_USERNAME=root
DB_PASSWORD=
```

### 2. Instalación de Dependencias

```bash
npm install
```

### 3. Configuración del Backend

1. Configura tu servidor web (Apache/Nginx) para servir la carpeta `api/`
2. Configura la base de datos en `api/config/database.php`
3. Ejecuta los scripts SQL en `api/database/`

### 4. Desarrollo

```bash
npm run dev
```

### 5. Producción

```bash
npm run build
```

## 🔧 Configuración de URLs

### Desarrollo
- **Frontend**: `http://localhost:5173`
- **Backend**: `http://localhost/coheteslucero/api`

### Producción
- **Frontend**: `https://tudominio.com`
- **Backend**: `https://tudominio.com/api`

## 📱 Componentes Principales

### Autenticación
- `LoginForm`: Formulario de inicio de sesión
- `UserMenu`: Menú de usuario
- `AuthContext`: Contexto de autenticación

### Productos
- `ProductoModal`: Modal de detalles de producto
- `ProductoForm`: Formulario de productos
- `ImageUploader`: Carga de imágenes

### Carrito
- `CarritoWidget`: Widget del carrito
- `CarritoItems`: Lista de items
- `CarritoResumen`: Resumen de compra

## 🎨 Estilos

- **CSS Modules**: Estilos modulares por componente
- **Responsive Design**: Adaptado a todos los dispositivos
- **Animaciones**: Transiciones suaves y profesionales

## 🔒 Seguridad

- **Sesiones seguras**: Cookie HttpOnly + SameSite=Lax, opcional Secure en HTTPS
- **CORS**: `Access-Control-Allow-Credentials: true` y orígenes permitidos configurables
- **Validación**: Validación en frontend y backend
- **Sanitización**: Datos sanitizados antes de procesar
- **Roles**: Endpoints críticos protegidos (admin requerido)

> Nota: Si prefieres JWT stateless, hay utilidades en `api/utils/JwtHandler.php` pero la implementación actual usa sesiones PHP.

## 🚀 Despliegue

### Requisitos del Servidor
- PHP 7.4+
- MySQL 5.7+
- Apache/Nginx
- Node.js 16+

### Pasos para Producción
1. Configura las variables de entorno para producción
2. Ejecuta `npm run build`
3. Sube los archivos de `dist/` al servidor
4. Configura el backend PHP
5. Configura la base de datos

## 📝 Notas

- Todas las URLs están centralizadas en `src/config/api.js`
- Los componentes están organizados por funcionalidad
- El código sigue las mejores prácticas de React
- Responsive design implementado en todos los componentes

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request
