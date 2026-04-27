let selectedRoleId = null;

function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

function selectWelcomeRole(role) {

    selectedRoleId = (role === 'cliente') ? 2 : 3;

    localStorage.setItem("selectedRole", selectedRoleId);

    // UI seleccionada
    ['cliente', 'prestador'].forEach(r => {
        const card = document.getElementById('role-card-' + r);
        if (card) card.classList.toggle('selected', r === role);
    });

    // activar botón login
    const btn = document.getElementById('welcome-login-btn');
    btn.style.opacity = '1';
    btn.style.pointerEvents = 'auto';

    toast(role === 'cliente'
        ? '👤 Cliente seleccionado'
        : '🔧 Profesional seleccionado'
    );
}

(function protectSession() {

    const user = localStorage.getItem("user");

    if (!user) {
        window.location.replace("../01_welcome/welcome.html");
        return;
    }

    try {
        const parsed = JSON.parse(user);

        const name = parsed.nombres;

        const sidebarName = document.getElementById("sidebar-name");
        const homeUser = document.getElementById("home-username");
        const sidebarRole = document.getElementById("sidebar-role");

        if (sidebarName) sidebarName.textContent = name;
        if (homeUser) homeUser.textContent = name;

        if (sidebarRole) {
            sidebarRole.textContent =
                parsed.rol == 1 ? "👑 Admin" :
                parsed.rol == 2 ? "👤 Cliente" :
                "🔧 Profesional";
        }

    } catch (e) {
        localStorage.clear();
        window.location.replace("../01_welcome/welcome.html");
    }

})();

function logout() {
    localStorage.clear();
    fetch("http://localhost/kstore/backend/auth/logout.php");
    window.location.replace("../01_welcome/welcome.html");
}