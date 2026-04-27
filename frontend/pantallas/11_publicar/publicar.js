/* ══════════════════════════════════════
   publicar.js — Publicar Servicio
══════════════════════════════════════ */

const ROUTES = {
    home:'../04_home/home.html', search:'../05_search/search.html',
    messages:'../06_mensajes/mensajes.html', orders:'../07_pedidos/pedidos.html',
    profile:'../08_perfil/perfil.html',
    notifications:'../10_notificaciones/notificaciones.html',
    settings:'../12_configuracion/configuracion.html',
    welcome:'../01_welcome/welcome.html',
};

function toast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
function nav(page) { if(ROUTES[page]) window.location.href=ROUTES[page]; }
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }

let selectedType = 'servicio';

function selectType(type) {
    selectedType = type;
    document.querySelectorAll('.pub-type-card').forEach(c => c.classList.remove('selected'));
    document.getElementById('type-' + type)?.classList.add('selected');
}

function publishService() {
    const title = document.getElementById('pub-title').value;
    const price = document.getElementById('pub-price').value;
    const city  = document.getElementById('pub-city').value;
    if (!title || !price || !city) { toast('⚠️ Completa todos los campos obligatorios'); return; }
    toast('✅ ¡Servicio "' + title + '" publicado exitosamente! 🎉');
    setTimeout(() => nav('home'), 1500);
}
