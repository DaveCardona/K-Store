/* ══════════════════════════════════════
   perfil.js — Lógica de Perfil
══════════════════════════════════════ */

const ROUTES = {
    home:'../04_home/home.html', search:'../05_search/search.html',
    messages:'../06_mensajes/mensajes.html', orders:'../07_pedidos/pedidos.html',
    'edit-profile':'../09_editar_perfil/editar_perfil.html',
    notifications:'../10_notificaciones/notificaciones.html',
    publish:'../11_publicar/publicar.html', settings:'../12_configuracion/configuracion.html',
    privacy:'../13_privacidad/privacidad.html', billing:'../14_facturacion/facturacion.html',
    language:'../15_idioma/idioma.html', welcome:'../01_welcome/welcome.html',
};

function toast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
function nav(page) { if(ROUTES[page]) window.location.href=ROUTES[page]; else toast('Pantalla: '+page); }
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }
function logout() { if(confirm('¿Cerrar sesión?')) window.location.href=ROUTES.welcome; }
