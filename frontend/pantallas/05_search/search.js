/* ══════════════════════════════════════
   search.js — Lógica de Búsqueda
══════════════════════════════════════ */

const ROUTES = {
    home:'../04_home/home.html', messages:'../06_mensajes/mensajes.html',
    orders:'../07_pedidos/pedidos.html', profile:'../08_perfil/perfil.html',
    notifications:'../10_notificaciones/notificaciones.html',
    publish:'../11_publicar/publicar.html', settings:'../12_configuracion/configuracion.html',
    welcome:'../01_welcome/welcome.html',
};

let searchCat = 'todos';
let minRating = 4.5;

function toast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
function nav(page) { if(ROUTES[page]) window.location.href=ROUTES[page]; }
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }

function renderSearch(q) {
    let list = services.filter(s => s.rating >= minRating);
    if (searchCat !== 'todos') list = list.filter(s => s.cat === searchCat);
    if (q) list = list.filter(s =>
        s.title.toLowerCase().includes(q.toLowerCase()) ||
        s.worker.toLowerCase().includes(q.toLowerCase())
    );
    const container = document.getElementById('search-results');
    if (!container) return;
    if (!list.length) {
        container.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><div class="empty-title">Sin resultados</div><div class="empty-sub">Intenta con otra búsqueda o categoría</div></div>';
        return;
    }
    container.innerHTML = list.map(s => `
        <div class="search-result-card" onclick="toast('Abriendo ${s.title}...')">
            <div class="search-result-img" style="background:${s.heroColor};">${s.emoji}</div>
            <div class="search-result-info">
                <div class="search-result-name">${s.title}</div>
                <div class="search-result-cat">${s.worker} · ⭐ ${s.rating}</div>
                <div style="font-size:12px;color:var(--text-light);margin-top:2px;">${s.reviews} reseñas</div>
            </div>
            <div style="text-align:right;">
                <div class="search-result-price">${s.price}</div>
                <button class="btn btn-ghost btn-sm" style="margin-top:6px;" onclick="event.stopPropagation();toast('Ver perfil de ${s.worker}')">Ver perfil</button>
            </div>
        </div>
    `).join('');
}

function toggleSearchFilter(el, cat) {
    document.querySelectorAll('#search-filter-chips .filter-chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    searchCat = cat;
    renderSearch(document.getElementById('search-input')?.value || '');
}

function setMinRating(el, val) {
    minRating = val;
    document.querySelectorAll('.filter-section .filter-chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    renderSearch(document.getElementById('search-input')?.value || '');
}

function sortResults(val) {
    const q = document.getElementById('search-input')?.value || '';
    let list = services.filter(s => s.rating >= minRating);
    if (searchCat !== 'todos') list = list.filter(s => s.cat === searchCat);
    if (q) list = list.filter(s => s.title.toLowerCase().includes(q.toLowerCase()) || s.worker.toLowerCase().includes(q.toLowerCase()));
    if (val==='rating')      list.sort((a,b) => b.rating - a.rating);
    else if (val==='price_asc')  list.sort((a,b) => a.priceNum - b.priceNum);
    else if (val==='price_desc') list.sort((a,b) => b.priceNum - a.priceNum);
    else if (val==='reviews')    list.sort((a,b) => b.reviews - a.reviews);
    const container = document.getElementById('search-results');
    container.innerHTML = list.map(s => `
        <div class="search-result-card" onclick="toast('Abriendo ${s.title}...')">
            <div class="search-result-img" style="background:${s.heroColor};">${s.emoji}</div>
            <div class="search-result-info">
                <div class="search-result-name">${s.title}</div>
                <div class="search-result-cat">${s.worker} · ⭐ ${s.rating}</div>
                <div style="font-size:12px;color:var(--text-light);margin-top:2px;">${s.reviews} reseñas</div>
            </div>
            <div style="text-align:right;">
                <div class="search-result-price">${s.price}</div>
                <button class="btn btn-ghost btn-sm" style="margin-top:6px;" onclick="event.stopPropagation();toast('Ver perfil')">Ver perfil</button>
            </div>
        </div>
    `).join('');
}

/* ─── Init ─── */
renderSearch('');
