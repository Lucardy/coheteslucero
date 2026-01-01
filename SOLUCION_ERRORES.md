# Solución de Errores en Producción

## Problemas Identificados

### 1. Error 404 en archivos JS (`main.js`, `index.js`)

**Problema:** El `index.html` está intentando cargar archivos desde `/src/main.jsx` que es para desarrollo.

**Solución:**
- El `index.html` que subiste es el de desarrollo
- Debes subir el `index.html` que se genera en la carpeta `dist/` después de hacer `npm run build:prod`
- Ese archivo tiene las rutas correctas a los archivos compilados en `/assets/`

**Pasos:**
1. Ejecutar: `npm run build:prod`
2. Subir TODO el contenido de la carpeta `dist/` a `public_html/`
3. Asegurarse de que el `index.html` en el servidor sea el de `dist/index.html`

### 2. Error 500 en la API

**Posibles causas:**
- Base de datos no configurada correctamente
- Variables de entorno no establecidas
- Permisos de archivos incorrectos
- Errores de PHP

**Solución paso a paso:**

#### a) Verificar conexión a la base de datos

Visita: `https://fuegosartificialessaturno.com/api/test-connection.php`

Esto te mostrará:
- Si la conexión a la base de datos funciona
- Qué configuración está usando
- Errores específicos

#### b) Configurar variables de entorno

Crea un archivo `.env` en la carpeta `api/` con:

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

**Nota:** Si el hosting no permite archivos `.env`, edita directamente `api/config/config.php` y asegúrate de que `ENVIRONMENT` esté en `'production'` y los valores de producción sean correctos.

#### c) Verificar permisos

```bash
chmod 755 api/
chmod 644 api/config/*.php
chmod 755 api/uploads/
chmod 755 api/uploads/productos/
chmod 755 api/uploads/temp/
```

#### d) Verificar logs de error

Revisa los logs de PHP del servidor o el archivo `api/config/error_log.php` si existe.

### 3. Error al recargar subpáginas (React Router)

**Problema:** Al recargar `/productos` o cualquier ruta, da error 404.

**Solución:**
- Ya creé el archivo `.htaccess` en la raíz
- Asegúrate de que esté en `public_html/.htaccess`
- Verifica que `mod_rewrite` esté habilitado en Apache

**Contenido del `.htaccess` (ya está creado):**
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
  
  # Si no es un archivo de la API, redirigir al index.html (para React Router)
  RewriteCond %{REQUEST_URI} !^/api/
  RewriteRule . /index.html [L]
</IfModule>
```

## Checklist de Despliegue

- [ ] Ejecutar `npm run build:prod`
- [ ] Subir TODO el contenido de `dist/` a `public_html/`
- [ ] Subir la carpeta `api/` completa a `public_html/api/`
- [ ] Crear archivo `.env` en `public_html/api/` o editar `config.php`
- [ ] Subir `.htaccess` a `public_html/`
- [ ] Verificar permisos de carpetas (755 para directorios, 644 para archivos)
- [ ] Importar base de datos
- [ ] Probar `https://fuegosartificialessaturno.com/api/test-connection.php`
- [ ] Verificar que las rutas de React Router funcionen

## Verificación Final

1. **Frontend:**
   - Visitar `https://fuegosartificialessaturno.com`
   - Debe cargar sin errores 404
   - Navegar a `/productos` y recargar la página (debe funcionar)

2. **API:**
   - Visitar `https://fuegosartificialessaturno.com/api/test-connection.php`
   - Debe mostrar conexión exitosa
   - Visitar `https://fuegosartificialessaturno.com/api/endpoints/productos/read.php`
   - Debe devolver JSON con productos (o array vacío si no hay)

3. **Rutas:**
   - Navegar a `/productos` y recargar (no debe dar 404)
   - Navegar a `/carrito` y recargar (no debe dar 404)

