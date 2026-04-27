let selectedRoleId = null;

function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

function selectWelcomeRole(role) {

    // 1 = cliente, 2 = profesional (ajusta si quieres)
    selectedRoleId = (role === 'cliente') ? 2 : 3;

    localStorage.setItem("selectedRole", selectedRoleId);

    // UI selección
    ['cliente', 'prestador'].forEach(r => {
        const card = document.getElementById('role-card-' + r);
        card.classList.toggle('selected', r === role);
    });

    // activar botón login
    const btn = document.getElementById('welcome-login-btn');
    btn.style.opacity = '1';
    btn.style.pointerEvents = 'auto';

    toast(role === 'cliente'
        ? '👤 Modo Cliente seleccionado'
        : '🔧 Modo Trabajador seleccionado'
    );
}