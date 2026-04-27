/* ══════════════════════════════════════
   welcome.js — Lógica de Bienvenida
══════════════════════════════════════ */

let welcomeRole = null;

/* ─── Toast ─── */
function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

/* ─── Selección de rol ─── */
function selectWelcomeRole(role) {
    welcomeRole = role;

    // Actualiza visual de las tarjetas
    ['cliente', 'prestador'].forEach(r => {
        const card = document.getElementById('role-card-' + r);
        card.classList.toggle('selected', r === role);
    });

    // Habilita el botón de login
    const btn = document.getElementById('welcome-login-btn');
    btn.style.opacity = '1';
    btn.style.pointerEvents = '';

    toast(role === 'cliente' ? '👤 Modo Cliente seleccionado' : '🔧 Modo Trabajador seleccionado');
}
