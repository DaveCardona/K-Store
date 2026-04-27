/* ══════════════════════════════════════
   login.js — Lógica de Inicio de Sesión
══════════════════════════════════════ */

function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

function togglePass() {
    const p = document.getElementById('login-pass');
    p.type = p.type === 'password' ? 'text' : 'password';
}

function loginUser() {
    const email = document.getElementById('login-email').value;
    const pass  = document.getElementById('login-pass').value;

    if (!email || !pass) {
        toast('⚠️ Completa todos los campos');
        return;
    }

    // Simula login (demo)
    toast('✅ Iniciando sesión...');
    setTimeout(() => {
        window.location.href = '../04_home/home.html';
    }, 1000);
}
