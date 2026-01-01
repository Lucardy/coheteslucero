# Guía de Instalación de Base de Datos - Fuegos Artificiales Saturno

## 📋 Archivos SQL y Orden de Ejecución

### ✅ Archivos a usar (en orden):

1. **01_schema.sql** ⭐ **OBLIGATORIO**
   - Crea todas las tablas principales
   - Incluye: roles, usuarios, categorias, productos, imagenes_producto, tipos_talle, talles, producto_talles
   - Ejecutar primero

2. **02_seed_core.sql** ⭐ **OBLIGATORIO**
   - Inserta datos esenciales:
     - Roles: 'admin' y 'user'
     - Usuario admin por defecto (email: admin@example.com)
     - Categoría base "General"
   - Ejecutar después de 01_schema.sql

3. **05_stock_tables.sql** ⚠️ **OPCIONAL** (solo si necesitas gestión de stock)
   - Crea tablas de stock y movimientos
   - Ejecutar después de 01_schema.sql

4. **03_seed_demo.sql** ⚠️ **OPCIONAL** (solo para pruebas)
   - Inserta un producto de ejemplo
   - Útil para validar la UI
   - Ejecutar después de 02_seed_core.sql

5. **99_update_admin_password.sql** ⚠️ **RECOMENDADO** (cambiar contraseña del admin)
   - Actualiza la contraseña del usuario admin
   - **IMPORTANTE**: Editar el archivo y cambiar el hash de contraseña
   - Ejecutar después de 02_seed_core.sql

---

## 🚀 Pasos para Crear la Base de Datos Completa

### Opción 1: Instalación Básica (Recomendada)

```sql
-- 1. Crear la base de datos (ajustar nombre si es necesario)
CREATE DATABASE IF NOT EXISTS coheteslucero DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE coheteslucero;

-- 2. Ejecutar esquema principal
SOURCE 01_schema.sql;

-- 3. Ejecutar datos esenciales
SOURCE 02_seed_core.sql;

-- 4. (Opcional) Actualizar contraseña del admin
-- Editar 99_update_admin_password.sql con tu hash de contraseña
SOURCE 99_update_admin_password.sql;
```

### Opción 2: Instalación Completa (con Stock)

```sql
-- 1. Crear la base de datos
CREATE DATABASE IF NOT EXISTS coheteslucero DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE coheteslucero;

-- 2. Ejecutar esquema principal
SOURCE 01_schema.sql;

-- 3. Ejecutar tablas de stock
SOURCE 05_stock_tables.sql;

-- 4. Ejecutar datos esenciales
SOURCE 02_seed_core.sql;

-- 5. (Opcional) Datos de prueba
SOURCE 03_seed_demo.sql;

-- 6. (Recomendado) Actualizar contraseña del admin
SOURCE 99_update_admin_password.sql;
```

---

## 📝 Notas Importantes

### Credenciales por Defecto
- **Email**: admin@example.com
- **Password**: Admin1234 (hash temporal - **CAMBIAR INMEDIATAMENTE**)

### Cambiar Contraseña del Admin

1. Generar hash en PHP:
```php
<?php
echo password_hash('TuNuevaPassword123', PASSWORD_DEFAULT);
?>
```

2. Editar `99_update_admin_password.sql`:
```sql
SET @NEW_HASH := 'TU_HASH_GENERADO_AQUI';
SET @ADMIN_EMAIL := 'admin@example.com';
UPDATE usuarios SET password = @NEW_HASH WHERE email = @ADMIN_EMAIL;
```

3. Ejecutar el script

---

## 🗑️ Archivos Eliminados (Duplicados)

Los siguientes archivos fueron eliminados por ser duplicados o versiones antiguas:
- ❌ `schema.sql` (reemplazado por `01_schema.sql`)
- ❌ `seed.sql` (reemplazado por `02_seed_core.sql` y `03_seed_demo.sql`)
- ❌ `auth_tables.sql` (contenido incluido en `01_schema.sql`)
- ❌ `stock_tables.sql` (reemplazado por `05_stock_tables.sql`)
- ❌ `talles_tables.sql` (contenido incluido en `01_schema.sql`)
- ❌ `update_admin_password.sql` (reemplazado por `99_update_admin_password.sql`)

---

## 📊 Estructura de Tablas Creadas

### Tablas Principales (01_schema.sql)
- `roles` - Roles de usuario
- `usuarios` - Usuarios del sistema
- `categorias` - Categorías de productos (con jerarquía)
- `productos` - Productos
- `imagenes_producto` - Imágenes de productos
- `tipos_talle` - Tipos de talles
- `talles` - Talles disponibles
- `producto_talles` - Relación producto-talle

### Tablas de Stock (05_stock_tables.sql - Opcional)
- `stock_productos` - Stock por producto
- `movimientos_stock` - Historial de movimientos de stock

---

## ✅ Verificación

Después de ejecutar los scripts, verificar:

```sql
-- Verificar tablas creadas
SHOW TABLES;

-- Verificar usuario admin
SELECT id, nombre, email, rol_id FROM usuarios WHERE email = 'admin@example.com';

-- Verificar roles
SELECT * FROM roles;

-- Verificar categoría base
SELECT * FROM categorias WHERE nombre = 'General';
```

---

## 🔧 Requisitos

- MySQL 8.0+ (funciona en 5.7 con mínimos ajustes)
- Charset: utf8mb4
- Collation: utf8mb4_unicode_ci

