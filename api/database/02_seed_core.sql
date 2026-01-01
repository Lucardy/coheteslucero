-- ------------------------------------------------------------
-- 02_seed_core.sql
-- Datos mínimos esenciales: roles, usuario admin, categoría base
-- ------------------------------------------------------------

INSERT INTO roles (nombre) VALUES ('admin')
  ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);
INSERT INTO roles (nombre) VALUES ('user')
  ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

-- Usuario admin por defecto
-- email: admin@cohetelucero.com
-- password: admin123
-- Se inserta con un hash generado por PHP password_hash('admin123', PASSWORD_DEFAULT)

SET @admin_email := 'admin@cohetelucero.com';
SET @admin_pass_hash := '$2y$10$ZkCB0GLsFmv9xrM2UYcDSuy.yY6EwD4IPrgpK/zdoEBoIOQr0ooiu';

INSERT INTO usuarios (nombre, apellido, email, password, rol_id, activo)
SELECT 'Admin', 'Root', @admin_email, @admin_pass_hash, r.id, 1
FROM roles r WHERE r.nombre = 'admin'
ON DUPLICATE KEY UPDATE email = email;

-- Categoría base
INSERT INTO categorias (nombre, descripcion, parent_id)
VALUES ('General', 'Categoría base', NULL)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);


