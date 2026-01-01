# Instrucciones de Despliegue en Producción

## Configuración del Servidor

### 1. Estructura de Carpetas en el Hosting

```
public_html/
├── index.html (desde dist/)
├── assets/ (desde dist/assets/)
├── favicon.svg
├── og-image.svg
├── .htaccess
└── api/
    ├── .htaccess
    ├── config/
    ├── controllers/
    ├── endpoints/
    ├── models/
    ├── uploads/
    └── ...
```

### 2. Base de Datos

**Datos de conexión:**
- Host: `localhost`
- Base de datos: `u239851822_coheteslucero`
- Usuario: `u239851822_lucardy14`
- Contraseña: `6S!2+5#d^Jk`

**Importar la base de datos:**
1. Acceder al phpMyAdmin del hosting
2. Seleccionar la base de datos `u239851822_coheteslucero`
3. Importar los archivos SQL desde `api/database/` en este orden:
   - `01_schema.sql` (estructura)
   - `02_seed_core.sql` (datos básicos)
   - `03_seed_demo.sql` (datos de ejemplo, opcional)
   - `05_stock_tables.sql` (tablas de stock)

### 3. Variables de Entorno

Crear un archivo `.env` en la carpeta `api/` con el siguiente contenido:

```env
APP_ENV=production
BASE_URL=https://fuegosartificialessaturno.com
API_URL=https://fuegosartificialessaturno.com/api
ALLOWED_ORIGINS=https://fuegosartificialessaturno.com,http://fuegosartificialessaturno.com

DB_HOST=localhost
DB_NAME=u239851822_coheteslucero
DB_USERNAME=u239851822_lucardy14
DB_PASSWORD=6S!2+5#d^Jk
```

**Nota:** Si el hosting no permite archivos `.env`, configurar estas variables directamente en `api/config/config.php` en la sección de producción.

### 4. Permisos de Carpetas

Asegurarse de que la carpeta `api/uploads/` tenga permisos de escritura:

```bash
chmod 755 api/uploads/
chmod 755 api/uploads/productos/
chmod 755 api/uploads/temp/
```

### 5. Archivos .htaccess

**Raíz del sitio (`public_html/.htaccess`):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Redirigir HTTP a HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  
  # Si el archivo o directorio existe, usarlo directamente
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # Si no es un archivo de la API, redirigir al index.html
  RewriteCond %{REQUEST_URI} !^/api/
  RewriteRule . /index.html [L]
</IfModule>
```

**Carpeta API (`public_html/api/.htaccess`):**
Ya está creado en `api/.htaccess`

### 6. Build del Frontend

Antes de subir, hacer el build de producción:

```bash
npm run build:prod
```

Esto generará los archivos en la carpeta `dist/` que deben subirse a `public_html/`.

### 7. Configuración del Frontend

El frontend ya está configurado para usar:
- `VITE_API_URL=https://fuegosartificialessaturno.com/api`
- `VITE_BASENAME=/`

Estos valores se pueden ajustar en el archivo `.env.production` antes de hacer el build.

### 8. Verificaciones Post-Despliegue

1. **Probar la conexión a la API:**
   - Visitar: `https://fuegosartificialessaturno.com/api/endpoints/productos/read.php`
   - Debe devolver JSON con los productos

2. **Verificar CORS:**
   - Abrir la consola del navegador
   - No debe haber errores de CORS

3. **Probar autenticación:**
   - Intentar iniciar sesión
   - Verificar que las cookies se establezcan correctamente

4. **Probar carga de imágenes:**
   - Subir una imagen de producto
   - Verificar que se guarde en `api/uploads/productos/`

### 9. SSL/HTTPS

Asegurarse de que el certificado SSL esté activo y configurado correctamente. El `.htaccess` redirige automáticamente HTTP a HTTPS.

### 10. Optimizaciones Adicionales

- Habilitar compresión GZIP en el servidor
- Configurar cache de archivos estáticos
- Verificar que PHP esté en versión 7.4 o superior
- Habilitar extensiones PHP necesarias: `pdo_mysql`, `gd`, `json`

## Troubleshooting

### Error de conexión a la base de datos
- Verificar que las credenciales sean correctas
- Verificar que el host sea `localhost` (puede variar según el hosting)
- Contactar al proveedor de hosting si persiste

### Error 404 en rutas del frontend
- Verificar que el `.htaccess` esté en la raíz
- Verificar que `mod_rewrite` esté habilitado en Apache

### Imágenes no se cargan
- Verificar permisos de la carpeta `uploads/`
- Verificar que la ruta en la base de datos sea correcta
- Verificar que las imágenes se suban correctamente

### Errores de CORS
- Verificar que el dominio esté en `ALLOWED_ORIGINS`
- Verificar que el `.htaccess` de la API esté configurado

## Contacto

Para problemas técnicos, revisar los logs de error en:
- `api/config/error_log.php`
- Logs del servidor web

