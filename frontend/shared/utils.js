/* ══════════════════════════════════════════════════
   utils.js — Utilidades globales de K-STORE
   Contiene: toast, navegación, sidebar, logout
══════════════════════════════════════════════════ */

/* ─── STATE ─── */
let currentUser  = null;
let welcomeRole  = null;
let regRole      = null;
let currentPage  = 'home';
let homeCat      = 'todos';
let searchCat    = 'todos';
let minRating    = 4.5;
let activeChatIdx = null;

/* ─── TOAST ─── */
function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

/* ─── NAVIGATION ─── */
const pageTitles = {
    home:'Inicio', search:'Buscar Servicios', messages:'Mensajes',
    profile:'Mi Perfil', notifications:'Notificaciones', orders:'Mis Pedidos',
    publish:'Publicar Servicio', settings:'Configuración', admin:'Panel Admin',
    privacy:'Privacidad y Seguridad', billing:'Pagos y Facturación',
    'edit-profile':'Editar Perfil', language:'Idioma'
};

function goToPage(page) {
    document.querySelectorAll('.page').forEach(p => {
        if (p.id.startsWith('page-')) p.classList.remove('active');
    });
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navEl = document.getElementById('nav-' + page);
    if (navEl) navEl.classList.add('active');
    const titleEl = document.getElementById('topbar-title');
    if (titleEl) titleEl.textContent = pageTitles[page] || page;
    currentPage = page;
    closeSidebar();
    if (page === 'search')   renderSearch(document.getElementById('search-input')?.value || '');
    if (page === 'messages') renderChatList();
}

/* ─── SIDEBAR ─── */
function openSidebar() {
    document.getElementById('sidebar')?.classList.add('open');
    document.getElementById('overlay')?.classList.add('show');
}
function closeSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('overlay')?.classList.remove('show');
}

/* ─── LOGOUT ─── */
function logout() {
    if (!confirm('¿Cerrar sesión?')) return;
    currentUser = null;
    document.getElementById('main-wrapper').style.display = 'none';
    document.getElementById('sidebar').style.display = 'none';
    document.getElementById('page-welcome').classList.add('active');
    welcomeRole = null;
    document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
    const btn = document.getElementById('welcome-login-btn');
    if (btn) { btn.style.opacity = '0.5'; btn.style.pointerEvents = 'none'; }
}

/* ─── PASSWORD STRENGTH ─── */
function updatePassStrength(val) {
    const bar   = document.getElementById('pass-strength-fill');
    const label = document.getElementById('pass-strength-label');
    if (!bar || !val) return;
    let s = 0;
    if (val.length >= 8)         s++;
    if (/[A-Z]/.test(val))       s++;
    if (/[0-9]/.test(val))       s++;
    if (/[^A-Za-z0-9]/.test(val))s++;
    const pct    = ['0%','25%','50%','75%','100%'][s];
    const colors = ['','#EF4444','#F59E0B','#10B981','var(--purple)'];
    const labels = ['','Contraseña débil','Contraseña regular','Contraseña buena','Contraseña muy segura ✓'];
    bar.style.width      = pct;
    bar.style.background = colors[s];
    label.textContent    = labels[s] || '';
    label.style.color    = colors[s] || 'var(--text-light)';
}

/* ─── TOGGLE PASS VISIBILITY ─── */
function togglePass() {
    const p = document.getElementById('login-pass');
    if (p) p.type = p.type === 'password' ? 'text' : 'password';
}
