# Solución para Error 404 al Recargar Subpáginas

## Problema
Al recargar la página en rutas como `/productos` o `/carrito`, aparece un error 404.

## Causa
El servidor intenta buscar un archivo físico en esas rutas, pero no existe. React Router maneja las rutas del lado del cliente, por lo que necesitamos configurar el servidor para que redirija todas las rutas al `index.html`.

## Solución

### 1. Verificar que el archivo `.htaccess` esté en el servidor

El archivo `.htaccess` debe estar en la **raíz del sitio web** (donde está el `index.html`), típicamente en `public_html/` o la carpeta raíz de tu dominio.

**Ubicación correcta:**
```
public_html/
  ├── index.html
  ├── .htaccess  ← DEBE ESTAR AQUÍ
  ├── assets/
  └── api/
```

### 2. Contenido del `.htaccess`

El archivo `.htaccess` ya está actualizado en el proyecto con la configuración correcta. Asegúrate de que el contenido sea:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Redirigir HTTP a HTTPS solo en producción (no en localhost)
  RewriteCond %{HTTPS} off
  RewriteCond %{HTTP_HOST} !^localhost [NC]
  RewriteCond %{HTTP_HOST} !^127\.0\.0\.1 [NC]
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  
  # Excluir archivos y directorios reales de la redirección
  # Si el archivo o directorio existe, usarlo directamente
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # Excluir rutas de la API
  RewriteCond %{REQUEST_URI} !^/api/
  
  # Excluir archivos estáticos (assets, imágenes, etc.)
  RewriteCond %{REQUEST_URI} !^/assets/
  RewriteCond %{REQUEST_URI} !^/favicon\.(ico|svg)$
  RewriteCond %{REQUEST_URI} !^/og-image\.(svg|png|jpg)$
  RewriteCond %{REQUEST_URI} !^/robots\.txt$
  RewriteCond %{REQUEST_URI} !^/sitemap\.xml$
  
  # Redirigir todas las demás rutas al index.html (para React Router)
  RewriteRule ^(.*)$ /index.html [L]
</IfModule>
```

### 3. Verificar que `mod_rewrite` esté habilitado

En la mayoría de los servidores compartidos (como Hostinger), `mod_rewrite` ya está habilitado. Si no funciona, contacta al soporte de tu hosting.

### 4. Verificar permisos del archivo

El archivo `.htaccess` debe tener permisos de lectura (644 o 644):
```bash
chmod 644 .htaccess
```

### 5. Verificar el basename en React

El código de `App.jsx` ya está configurado para usar `/` como basename en producción. Esto significa que las rutas se manejan desde la raíz del dominio.

### 6. Pasos para aplicar la solución

1. **Asegúrate de tener el `.htaccess` actualizado:**
   - El archivo ya está actualizado en el proyecto
   - Copia el contenido del `.htaccess` del proyecto

2. **Sube el `.htaccess` al servidor:**
   - Conéctate por FTP/SFTP o usa el administrador de archivos de tu hosting
   - Sube el archivo `.htaccess` a la raíz de `public_html/` (donde está el `index.html`)

3. **Verifica que el archivo esté en la ubicación correcta:**
   - Debe estar en la misma carpeta que `index.html`
   - No debe estar dentro de subcarpetas

4. **Prueba la solución:**
   - Visita `https://fuegosartificialessaturno.com/productos`
   - Recarga la página (F5 o Ctrl+R)
   - Debe cargar correctamente sin error 404

### 7. Si aún no funciona

1. **Verifica los logs del servidor:**
   - Revisa los logs de error de Apache en tu panel de hosting
   - Busca errores relacionados con `mod_rewrite` o `.htaccess`

2. **Prueba acceder directamente al `.htaccess`:**
   - Intenta acceder a `https://fuegosartificialessaturno.com/.htaccess`
   - Debe dar un error 403 (Forbidden), lo que significa que el archivo existe
   - Si da 404, el archivo no está en la ubicación correcta

3. **Verifica que el archivo no tenga errores de sintaxis:**
   - Asegúrate de que no haya caracteres extraños
   - Verifica que todas las líneas terminen correctamente

4. **Contacta al soporte de tu hosting:**
   - Pregunta si `mod_rewrite` está habilitado
   - Pregunta si hay alguna restricción en el uso de `.htaccess`

### 8. Verificación final

Después de aplicar la solución, prueba estas rutas:

- ✅ `https://fuegosartificialessaturno.com/` (debe funcionar)
- ✅ `https://fuegosartificialessaturno.com/productos` (debe funcionar)
- ✅ `https://fuegosartificialessaturno.com/carrito` (debe funcionar)
- ✅ `https://fuegosartificialessaturno.com/productos/123` (debe funcionar)
- ✅ Recargar cualquiera de estas páginas (debe funcionar sin 404)

## Nota importante

El archivo `.htaccess` debe estar en la **raíz del sitio web** (donde está el `index.html`), no en subcarpetas. Si tu sitio está en una subcarpeta, ajusta el `RewriteBase` en consecuencia.

