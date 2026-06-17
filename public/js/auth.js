// auth.js — Login y Registro

// ── Tabs ─────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
    hideAlert();
  });
});

function showAlert(msg, type = 'error') {
  const el = document.getElementById('alert');
  el.textContent = msg;
  el.className = 'alert ' + type;
  el.classList.remove('hidden');
}
function hideAlert() {
  document.getElementById('alert').classList.add('hidden');
}
function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  btn.querySelector('.btn-text').classList.toggle('hidden', loading);
  btn.querySelector('.btn-loader').classList.toggle('hidden', !loading);
  btn.disabled = loading;
}

// ── Login ─────────────────────────────────────
document.getElementById('btn-login').addEventListener('click', async () => {
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!email || !password) { showAlert('Completa todos los campos'); return; }

  setLoading('btn-login', true);
  try {
    const res  = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) { showAlert(data.error || 'Error al iniciar sesión'); return; }
    showAlert('¡Bienvenido! Redirigiendo...', 'success');
    setTimeout(() => window.location.href = '/dashboard', 800);

  } catch (e) {
    showAlert('Error de conexión. Intenta de nuevo.');
  } finally {
    setLoading('btn-login', false);
  }
});

// ── Registro ──────────────────────────────────
document.getElementById('btn-register').addEventListener('click', async () => {
  const nombre   = document.getElementById('reg-nombre').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;

  if (!nombre || !email || !password) { showAlert('Completa todos los campos'); return; }
  if (password.length < 6) { showAlert('La contraseña debe tener al menos 6 caracteres'); return; }

  setLoading('btn-register', true);
  try {
    const res  = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password })
    });
    const data = await res.json();

    if (!res.ok) { showAlert(data.error || 'Error al registrarse'); return; }
    showAlert('¡Cuenta creada! Redirigiendo...', 'success');
    setTimeout(() => window.location.href = '/dashboard', 800);

  } catch (e) {
    showAlert('Error de conexión. Intenta de nuevo.');
  } finally {
    setLoading('btn-register', false);
  }
});

// Enter key support
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const activeTab = document.querySelector('.tab-content.active').id;
  if (activeTab === 'tab-login')    document.getElementById('btn-login').click();
  if (activeTab === 'tab-register') document.getElementById('btn-register').click();
});
