-- ============================================
-- BASE DE DATOS: TaskApp - Equipo 2 UNIFRANZ
-- Plataforma: Supabase (PostgreSQL)
-- ============================================
-- Ejecuta este script en Supabase → SQL Editor

-- 1. Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id          SERIAL PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  creado_en   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla de tareas
CREATE TABLE IF NOT EXISTS tareas (
  id           SERIAL PRIMARY KEY,
  usuario_id   INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  titulo       VARCHAR(200) NOT NULL,
  descripcion  TEXT,
  completada   BOOLEAN DEFAULT FALSE,
  prioridad    VARCHAR(10) DEFAULT 'media' CHECK (prioridad IN ('alta', 'media', 'baja')),
  creado_en    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Índices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_tareas_usuario ON tareas(usuario_id);
CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);

-- 4. Función para actualizar timestamp automáticamente
CREATE OR REPLACE FUNCTION actualizar_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.actualizado_en = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. Trigger en tareas
DROP TRIGGER IF EXISTS trigger_actualizar_tarea ON tareas;
CREATE TRIGGER trigger_actualizar_tarea
  BEFORE UPDATE ON tareas
  FOR EACH ROW EXECUTE FUNCTION actualizar_timestamp();

-- 6. Datos de prueba (opcional)
-- INSERT INTO usuarios (nombre, email, password) VALUES
--   ('Usuario Demo', 'demo@test.com', '$2a$10$HASH_AQUI');

-- Verificar tablas creadas
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public';
