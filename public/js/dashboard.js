// dashboard.js — Gestión de tareas

let tareasFiltro = 'todas';
let tareasData   = [];

// ── Inicializar ───────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  await verificarSesion();
  await cargarStats();
  await cargarTareas();
  inicializarEventos();
});

async function verificarSesion() {
  try {
    const res  = await fetch('/api/me');
    if (!res.ok) { window.location.href = '/'; return; }
    const user = await res.json();
    document.getElementById('user-greeting').textContent = `Hola, ${user.nombre.split(' ')[0]} 👋`;
  } catch {
    window.location.href = '/';
  }
}

async function cargarStats() {
  try {
    const res  = await fetch('/api/stats');
    const data = await res.json();
    document.getElementById('stat-total').textContent       = data.total       || 0;
    document.getElementById('stat-completadas').textContent = data.completadas || 0;
    document.getElementById('stat-pendientes').textContent  = data.pendientes  || 0;
    document.getElementById('stat-alta').textContent        = data.alta_prioridad || 0;
  } catch (e) { console.error('Error stats:', e); }
}

async function cargarTareas() {
  const lista = document.getElementById('tareas-lista');
  lista.innerHTML = '<div class="loading-state">Cargando tareas...</div>';

  try {
    let url = '/api/tareas';
    if (tareasFiltro === 'pendientes')  url += '?completada=false';
    if (tareasFiltro === 'completadas') url += '?completada=true';
    if (tareasFiltro === 'alta')        url += '?prioridad=alta&completada=false';

    const res  = await fetch(url);
    tareasData = await res.json();
    renderizarTareas(tareasData);
  } catch (e) {
    lista.innerHTML = '<div class="empty-state">Error al cargar tareas.</div>';
  }
}

function renderizarTareas(tareas) {
  const lista = document.getElementById('tareas-lista');
  if (!tareas.length) {
    lista.innerHTML = '<div class="empty-state">¡Sin tareas aquí! Crea una nueva arriba 🎉</div>';
    return;
  }
  lista.innerHTML = tareas.map(t => tarjetaTarea(t)).join('');
}

function tarjetaTarea(t) {
  const fecha = new Date(t.creado_en).toLocaleDateString('es-BO', { day: '2-digit', month: 'short' });
  return `
    <div class="tarea-card ${t.completada ? 'completada' : ''}" data-id="${t.id}">
      <div class="tarea-check ${t.completada ? 'checked' : ''}" onclick="toggleTarea(${t.id})"></div>
      <div class="tarea-body">
        <div class="tarea-titulo">${escHtml(t.titulo)}</div>
        ${t.descripcion ? `<div class="tarea-desc">${escHtml(t.descripcion)}</div>` : ''}
        <div class="tarea-meta">
          <span class="badge ${t.prioridad}">${t.prioridad.charAt(0).toUpperCase() + t.prioridad.slice(1)}</span>
          <span class="tarea-fecha">${fecha}</span>
        </div>
      </div>
      <div class="tarea-acciones">
        <button class="btn-icon" onclick="abrirEditar(${t.id})" title="Editar">✏️</button>
        <button class="btn-icon delete" onclick="eliminarTarea(${t.id})" title="Eliminar">🗑️</button>
      </div>
    </div>`;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── Crear tarea ───────────────────────────────
async function crearTarea() {
  const titulo      = document.getElementById('nueva-titulo').value.trim();
  const descripcion = document.getElementById('nueva-descripcion').value.trim();
  const prioridad   = document.getElementById('nueva-prioridad').value;

  if (!titulo) { document.getElementById('nueva-titulo').focus(); return; }

  const btn = document.getElementById('btn-crear');
  btn.disabled = true; btn.textContent = 'Guardando...';

  try {
    const res = await fetch('/api/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, descripcion, prioridad })
    });
    if (!res.ok) { alert('Error al crear tarea'); return; }

    document.getElementById('nueva-titulo').value      = '';
    document.getElementById('nueva-descripcion').value = '';
    document.getElementById('nueva-prioridad').value   = 'media';

    await Promise.all([cargarStats(), cargarTareas()]);
  } catch (e) {
    alert('Error de conexión');
  } finally {
    btn.disabled = false; btn.textContent = '+ Agregar tarea';
  }
}

// ── Toggle completada ─────────────────────────
async function toggleTarea(id) {
  try {
    await fetch(`/api/tareas/${id}/toggle`, { method: 'PATCH' });
    await Promise.all([cargarStats(), cargarTareas()]);
  } catch (e) { alert('Error al actualizar'); }
}

// ── Eliminar ──────────────────────────────────
async function eliminarTarea(id) {
  if (!confirm('¿Eliminar esta tarea?')) return;
  try {
    const res = await fetch(`/api/tareas/${id}`, { method: 'DELETE' });
    if (!res.ok) { alert('Error al eliminar'); return; }
    await Promise.all([cargarStats(), cargarTareas()]);
  } catch (e) { alert('Error de conexión'); }
}

// ── Editar ─────────────────────────────────────
function abrirEditar(id) {
  const t = tareasData.find(x => x.id === id);
  if (!t) return;
  document.getElementById('edit-id').value           = t.id;
  document.getElementById('edit-titulo').value        = t.titulo;
  document.getElementById('edit-descripcion').value   = t.descripcion || '';
  document.getElementById('edit-prioridad').value     = t.prioridad;
  document.getElementById('edit-completada').checked  = t.completada;
  document.getElementById('modal-editar').classList.remove('hidden');
}

function cerrarModal() {
  document.getElementById('modal-editar').classList.add('hidden');
}

async function guardarEdicion() {
  const id          = document.getElementById('edit-id').value;
  const titulo      = document.getElementById('edit-titulo').value.trim();
  const descripcion = document.getElementById('edit-descripcion').value.trim();
  const prioridad   = document.getElementById('edit-prioridad').value;
  const completada  = document.getElementById('edit-completada').checked;

  if (!titulo) { document.getElementById('edit-titulo').focus(); return; }

  try {
    const res = await fetch(`/api/tareas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, descripcion, prioridad, completada })
    });
    if (!res.ok) { alert('Error al guardar cambios'); return; }
    cerrarModal();
    await Promise.all([cargarStats(), cargarTareas()]);
  } catch (e) { alert('Error de conexión'); }
}

// ── Logout ─────────────────────────────────────
async function logout() {
  await fetch('/api/logout', { method: 'POST' });
  window.location.href = '/';
}

// ── Eventos ────────────────────────────────────
function inicializarEventos() {
  document.getElementById('btn-crear').addEventListener('click', crearTarea);
  document.getElementById('nueva-titulo').addEventListener('keydown', e => {
    if (e.key === 'Enter') crearTarea();
  });

  document.getElementById('btn-logout').addEventListener('click', logout);
  document.getElementById('modal-close').addEventListener('click', cerrarModal);
  document.getElementById('modal-cancel').addEventListener('click', cerrarModal);
  document.getElementById('btn-guardar-edicion').addEventListener('click', guardarEdicion);
  document.getElementById('modal-editar').addEventListener('click', e => {
    if (e.target === e.currentTarget) cerrarModal();
  });

  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      tareasFiltro = btn.dataset.filter;
      cargarTareas();
    });
  });
}
