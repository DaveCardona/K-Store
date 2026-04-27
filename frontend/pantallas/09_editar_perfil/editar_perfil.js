/* ══════════════════════════════════════
   editar_perfil.js — Editar Perfil
══════════════════════════════════════ */

const ROUTES = {
    home:'../04_home/home.html', search:'../05_search/search.html',
    messages:'../06_mensajes/mensajes.html', orders:'../07_pedidos/pedidos.html',
    profile:'../08_perfil/perfil.html',
    notifications:'../10_notificaciones/notificaciones.html',
    publish:'../11_publicar/publicar.html', settings:'../12_configuracion/configuracion.html',
    welcome:'../01_welcome/welcome.html',
};

function toast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
function nav(page) { if(ROUTES[page]) window.location.href=ROUTES[page]; }
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }

function toggleNewPass() {
    const p = document.getElementById('new-pass');
    p.type = p.type === 'password' ? 'text' : 'password';
}

function updatePassStrength(val) {
    const bar   = document.getElementById('pass-strength-fill');
    const label = document.getElementById('pass-strength-label');
    if (!bar) return;
    let s = 0;
    if (val.length >= 8)          s++;
    if (/[A-Z]/.test(val))        s++;
    if (/[0-9]/.test(val))        s++;
    if (/[^A-Za-z0-9]/.test(val)) s++;
    const pct    = ['0%','25%','50%','75%','100%'][s];
    const colors = ['','#EF4444','#F59E0B','#10B981','#7C3AED'];
    const labels = ['','Contraseña débil','Contraseña regular','Contraseña buena','Contraseña muy segura ✓'];
    bar.style.width = pct; bar.style.background = colors[s];
    if (label) { label.textContent = labels[s] || ''; label.style.color = colors[s] || '#6B7280'; }
}

function saveProfile() {
    const name = document.getElementById('ep-name').value;
    if (!name.trim()) { toast('⚠️ El nombre no puede estar vacío'); return; }
    // Actualiza preview de avatar con iniciales
    const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    document.getElementById('edit-avatar-preview').textContent = initials;
    toast('✅ Perfil de ' + name + ' actualizado correctamente');
    setTimeout(() => nav('profile'), 1200);
}
