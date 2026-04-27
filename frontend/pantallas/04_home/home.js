/* ══════════════════════════════════════
   home.js — Lógica de Inicio
══════════════════════════════════════ */

/* ─── Rutas de pantallas ─── */
const PAGE_ROUTES = {
    search:        '../05_search/search.html',
    messages:      '../06_mensajes/mensajes.html',
    orders:        '../07_pedidos/pedidos.html',
    profile:       '../08_perfil/perfil.html',
    notifications: '../10_notificaciones/notificaciones.html',
    publish:       '../11_publicar/publicar.html',
    settings:      '../12_configuracion/configuracion.html',
};

const pageTitles = {
    home:'Inicio', search:'Buscar Servicios', messages:'Mensajes',
    profile:'Mi Perfil', notifications:'Notificaciones', orders:'Mis Pedidos',
    publish:'Publicar Servicio', settings:'Configuración',
};

let homeCat = 'todos';

/* ─── Toast ─── */
function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

/* ─── Navegación ─── */
function goToPage(page) {
    if (PAGE_ROUTES[page]) {
        window.location.href = PAGE_ROUTES[page];
        return;
    }
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navEl = document.getElementById('nav-' + page);
    if (navEl) navEl.classList.add('active');
    document.getElementById('topbar-title').textContent = pageTitles[page] || page;
    closeSidebar();
}

/* ─── Sidebar ─── */
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }

/* ─── Logout ─── */
function logout() {
    if (!confirm('¿Cerrar sesión?')) return;
    window.location.href = '../01_welcome/welcome.html';
}

/* ─── Cards ─── */
function renderCards(cat) {
    homeCat = cat;
    const list = cat === 'todos' ? services : services.filter(s => s.cat === cat);
    const grid = document.getElementById('home-cards');
    if (!list.length) {
        grid.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><div class="empty-title">Sin servicios</div><div class="empty-sub">No hay servicios en esta categoría</div></div>';
        return;
    }
    grid.innerHTML = list.map(s => `
        <div class="service-card" onclick="openDetail(${s.id})">
            <div class="service-img" style="background:${s.heroColor};">
                ${s.emoji}
                ${s.badge ? `<div class="service-badge-top">${s.badge}</div>` : ''}
                <button class="fav-btn" onclick="event.stopPropagation();this.textContent=this.textContent==='🤍'?'❤️':'🤍'">🤍</button>
            </div>
            <div class="service-body">
                <div class="service-header-row">
                    <div class="worker-avatar">${s.initials}</div>
                    <div>
                        <div class="worker-name">${s.worker}</div>
                        <div class="worker-rating">⭐ ${s.rating} · ${s.reviews} reseñas</div>
                    </div>
                </div>
                <div class="service-title">${s.title}</div>
                <div class="service-desc">${s.desc}</div>
                <div class="service-footer">
                    <div class="service-price">${s.price.split('/')[0]} <span>/${s.price.split('/')[1]}</span></div>
                    <div style="display:flex;gap:6px;">
                        <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();toast('Abriendo chat...')">💬</button>
                        <button class="btn btn-purple btn-sm" onclick="event.stopPropagation();openDetail(${s.id})">Ver →</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function setCat(el, cat) {
    document.querySelectorAll('#home-cats .cat-chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    renderCards(cat);
}

/* ─── Detail modal ─── */
function openDetail(id) {
    const s = services.find(x => x.id === id);
    if (!s) return;
    document.getElementById('detail-hero').style.background = s.heroColor;
    document.getElementById('detail-hero-icon').textContent = s.emoji;
    document.getElementById('detail-avatar').textContent    = s.initials;
    document.getElementById('detail-worker').textContent    = s.worker;
    document.getElementById('detail-rating-txt').textContent = `${s.rating} (${s.reviews} reseñas)`;
    document.getElementById('detail-title').textContent     = s.title;
    document.getElementById('detail-price').innerHTML       = `${s.price.split('/')[0]} <span>/${s.price.split('/')[1]}</span>`;
    document.getElementById('detail-desc').textContent      = s.desc;
    document.getElementById('detail-heart').textContent     = '🤍';
    document.getElementById('detail-modal').classList.add('show');
    document.getElementById('overlay-detail').classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeDetail() {
    document.getElementById('detail-modal').classList.remove('show');
    document.getElementById('overlay-detail').classList.remove('show');
    document.body.style.overflow = '';
}
function toggleDetailFav() {
    const h = document.getElementById('detail-heart');
    h.textContent = h.textContent === '🤍' ? '❤️' : '🤍';
    toast(h.textContent === '❤️' ? '❤️ Agregado a favoritos' : 'Eliminado de favoritos');
}

/* ─── Booking modal ─── */
function openBooking()  { closeDetail(); document.getElementById('booking-modal').classList.add('show'); }
function closeBooking() { document.getElementById('booking-modal').classList.remove('show'); }
function selectDay(el)  { document.querySelectorAll('.booking-day').forEach(d => d.classList.remove('selected')); el.classList.add('selected'); }
function selectTime(el) {
    if (el.classList.contains('unavailable')) return;
    document.querySelectorAll('.time-slot').forEach(t => t.classList.remove('selected'));
    el.classList.add('selected');
}

/* ─── Init ─── */
renderCards('todos');
