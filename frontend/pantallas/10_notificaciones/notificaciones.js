/* ══════════════════════════════════════
   notificaciones.js — Notificaciones
══════════════════════════════════════ */

const ROUTES = {
    home:'../04_home/home.html', search:'../05_search/search.html',
    messages:'../06_mensajes/mensajes.html', orders:'../07_pedidos/pedidos.html',
    profile:'../08_perfil/perfil.html',
    publish:'../11_publicar/publicar.html', settings:'../12_configuracion/configuracion.html',
    welcome:'../01_welcome/welcome.html',
};

function toast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
function nav(page) { if(ROUTES[page]) window.location.href=ROUTES[page]; }
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }

/* ─── Marcar una como leída al hacer clic ─── */
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.notif-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (e.target.classList.contains('notif-dismiss')) return;
            item.classList.remove('unread');
        });
    });
});

/* ─── Descartar notificación ─── */
function dismissNotif(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('dismissed');
    setTimeout(() => el.remove(), 350);
}

/* ─── Marcar todas como leídas ─── */
function markAllRead() {
    document.querySelectorAll('.notif-item.unread').forEach(n => n.classList.remove('unread'));
    toast('✅ Todas marcadas como leídas');
}
