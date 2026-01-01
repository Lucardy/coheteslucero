# Base de datos: instalación rápida

> 📖 **Para una guía completa y detallada, ver [INSTALACION.md](./INSTALACION.md)**

## Archivos en orden recomendado:

1. **01_schema.sql** ⭐ (OBLIGATORIO)
   - Crea tablas: roles, usuarios, categorias (con parent_id), productos, imagenes_producto, tipos_talle, talles, producto_talles.
   - Incluye índices y claves foráneas.

2. **02_seed_core.sql** ⭐ (OBLIGATORIO)
   - Inserta roles básicos y un usuario admin por defecto:
     - email: admin@example.com
     - password: Admin1234 (hash placeholder). Cambiá luego con 99_update_admin_password.sql.
   - Agrega categoría base "General".

3. **05_stock_tables.sql** ⚠️ (OPCIONAL - solo si necesitás gestión de stock)
   - Crea tablas de stock y movimientos.

4. **03_seed_demo.sql** ⚠️ (OPCIONAL - solo para pruebas)
   - Inserta un producto con imagen para validar la UI.

5. **99_update_admin_password.sql** ⚠️ (RECOMENDADO)
   - Actualizá el hash de la password del admin. Recomendado generar el hash con `password_hash()` en PHP y pegarlo en el script.

## Instalación Rápida

```sql
CREATE DATABASE IF NOT EXISTS coheteslucero DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE coheteslucero;

SOURCE 01_schema.sql;
SOURCE 02_seed_core.sql;
-- (Opcional) SOURCE 05_stock_tables.sql;
-- (Opcional) SOURCE 03_seed_demo.sql;
-- (Recomendado) SOURCE 99_update_admin_password.sql;
```

**Notas:**
- Motor: MySQL 8.0+ (funciona en 5.7 con mínimos ajustes).
- Charset/Collation: utf8mb4_unicode_ci.
- Ajustá el nombre de la base si usás `CREATE DATABASE` (comentado en 01_schema.sql).
- Subí imágenes a `api/uploads/` según rutas devueltas por el backend.

**Ver [INSTALACION.md](./INSTALACION.md) para más detalles.**


