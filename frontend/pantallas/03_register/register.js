/* ══════════════════════════════════════
   register.js — Lógica de Registro
══════════════════════════════════════ */

let regRole = null;

function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

function setRegisterRole(role) {
    regRole = role;
    document.getElementById('register-step-role').style.display = 'none';
    document.getElementById('register-step-form').style.display = '';
    document.getElementById('register-subtitle').textContent =
        role === 'prestador' ? '👷‍♂️ Registro Profesional' : '🏠 Registro Cliente';
    const catsWrap = document.getElementById('reg-cats-wrap');
    catsWrap.style.display = role === 'prestador' ? '' : 'none';
}

function goBackToRoleStep() {
    document.getElementById('register-step-role').style.display = '';
    document.getElementById('register-step-form').style.display = 'none';
    document.getElementById('register-subtitle').textContent = 'Elige cómo vas a usar K-STORE';
}

function finishRegister() {
    const name = document.getElementById('reg-name').value || 'Nuevo Usuario';
    toast('¡Cuenta creada exitosamente! 🎉');
    setTimeout(() => {
        window.location.href = '../04_home/home.html';
    }, 1200);
}

function updatePassStrength(val) {
    const bar   = document.getElementById('pass-strength-fill');
    const label = document.getElementById('pass-strength-label');
    if (!bar || !val) return;
    let s = 0;
    if (val.length >= 8)          s++;
    if (/[A-Z]/.test(val))        s++;
    if (/[0-9]/.test(val))        s++;
    if (/[^A-Za-z0-9]/.test(val)) s++;
    const pct    = ['0%','25%','50%','75%','100%'][s];
    const colors = ['','#EF4444','#F59E0B','#10B981','#7C3AED'];
    const labels = ['','Contraseña débil','Contraseña regular','Contraseña buena','Contraseña muy segura ✓'];
    bar.style.width = pct; bar.style.background = colors[s];
    label.textContent = labels[s] || ''; label.style.color = colors[s] || '#6B7280';
}
