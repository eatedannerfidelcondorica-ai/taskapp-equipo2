// ============================================
// api/index.js - Servidor principal TaskApp
// Equipo 2 - UNIFRANZ - Vercel Deployment
// ============================================

require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Base de datos ────────────────────────────
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// ── Middlewares ──────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'taskapp_secret_2024',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 horas
}));

// ── Middleware de autenticación ──────────────
function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'No autenticado' });
  }
  next();
}

// ============================================
// RUTAS DE PÁGINAS HTML
// ============================================

app.get('/', (req, res) => {
  if (req.session.userId) {
    return res.redirect('/dashboard');
  }
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/dashboard', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, '../public/dashboard.html'));
});

// ============================================
// API - AUTENTICACIÓN
// ============================================

// Registro
app.post('/api/register', async (req, res) => {
  const { nombre, email, password } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
  }

  try {
    const existe = await pool.query('SELECT id FROM usuarios WHERE email = $1', [email]);
    if (existe.rows.length > 0) {
      return res.status(400).json({ error: 'El correo ya está registrado' });
    }

    const hash = await bcrypt.hash(password, 10);
    const resultado = await pool.query(
      'INSERT INTO usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING id, nombre, email',
      [nombre, email, hash]
    );

    req.session.userId = resultado.rows[0].id;
    req.session.userName = resultado.rows[0].nombre;
    res.json({ success: true, user: resultado.rows[0] });

  } catch (err) {
    console.error('Error en registro:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña requeridos' });
  }

  try {
    const resultado = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1',
      [email]
    );

    if (resultado.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    const usuario = resultado.rows[0];
    const passwordOk = await bcrypt.compare(password, usuario.password);

    if (!passwordOk) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    req.session.userId = usuario.id;
    req.session.userName = usuario.nombre;
    res.json({ success: true, user: { id: usuario.id, nombre: usuario.nombre, email: usuario.email } });

  } catch (err) {
    console.error('Error en login:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Logout
app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// Sesión actual
app.get('/api/me', requireAuth, async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT id, nombre, email, creado_en FROM usuarios WHERE id = $1',
      [req.session.userId]
    );
    res.json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener usuario' });
  }
});

// ============================================
// API - TAREAS (CRUD completo)
// ============================================

// Obtener todas las tareas del usuario
app.get('/api/tareas', requireAuth, async (req, res) => {
  try {
    const { prioridad, completada } = req.query;
    let query = 'SELECT * FROM tareas WHERE usuario_id = $1';
    const params = [req.session.userId];

    if (prioridad) {
      params.push(prioridad);
      query += ` AND prioridad = $${params.length}`;
    }
    if (completada !== undefined) {
      params.push(completada === 'true');
      query += ` AND completada = $${params.length}`;
    }

    query += ' ORDER BY creado_en DESC';
    const resultado = await pool.query(query, params);
    res.json(resultado.rows);

  } catch (err) {
    console.error('Error obteniendo tareas:', err.message);
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

// Crear tarea
app.post('/api/tareas', requireAuth, async (req, res) => {
  const { titulo, descripcion, prioridad } = req.body;

  if (!titulo || titulo.trim() === '') {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  try {
    const resultado = await pool.query(
      `INSERT INTO tareas (usuario_id, titulo, descripcion, prioridad)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [req.session.userId, titulo.trim(), descripcion || '', prioridad || 'media']
    );
    res.status(201).json(resultado.rows[0]);

  } catch (err) {
    console.error('Error creando tarea:', err.message);
    res.status(500).json({ error: 'Error al crear tarea' });
  }
});

// Actualizar tarea
app.put('/api/tareas/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, completada, prioridad } = req.body;

  try {
    const resultado = await pool.query(
      `UPDATE tareas SET titulo = $1, descripcion = $2, completada = $3, prioridad = $4
       WHERE id = $5 AND usuario_id = $6 RETURNING *`,
      [titulo, descripcion, completada, prioridad, id, req.session.userId]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json(resultado.rows[0]);

  } catch (err) {
    console.error('Error actualizando tarea:', err.message);
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
});

// Marcar completada/pendiente
app.patch('/api/tareas/:id/toggle', requireAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const resultado = await pool.query(
      `UPDATE tareas SET completada = NOT completada
       WHERE id = $1 AND usuario_id = $2 RETURNING *`,
      [id, req.session.userId]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json(resultado.rows[0]);

  } catch (err) {
    console.error('Error en toggle:', err.message);
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
});

// Eliminar tarea
app.delete('/api/tareas/:id', requireAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const resultado = await pool.query(
      'DELETE FROM tareas WHERE id = $1 AND usuario_id = $2 RETURNING id',
      [id, req.session.userId]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json({ success: true, mensaje: 'Tarea eliminada' });

  } catch (err) {
    console.error('Error eliminando tarea:', err.message);
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
});

// Estadísticas del usuario
app.get('/api/stats', requireAuth, async (req, res) => {
  try {
    const resultado = await pool.query(
      `SELECT
        COUNT(*) FILTER (WHERE usuario_id = $1) AS total,
        COUNT(*) FILTER (WHERE usuario_id = $1 AND completada = true) AS completadas,
        COUNT(*) FILTER (WHERE usuario_id = $1 AND completada = false) AS pendientes,
        COUNT(*) FILTER (WHERE usuario_id = $1 AND prioridad = 'alta' AND completada = false) AS alta_prioridad
       FROM tareas`,
      [req.session.userId]
    );
    res.json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
});

// ── Iniciar servidor ─────────────────────────
app.listen(PORT, () => {
  console.log(`✅ TaskApp corriendo en http://localhost:${PORT}`);
});

module.exports = app;
