/* ══════════════════════════════════════
   admin.js — Panel de Administración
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

/* ─── Datos de usuarios ─── */
const users = [
    { name:'María García',   role:'cliente',   roleLbl:'👤 Cliente',   city:'Bogotá',       status:'active',    statusLbl:'✓ Activo',    date:'01/03/2026' },
    { name:'Juan Rodríguez', role:'prestador', roleLbl:'🔧 Prestador', city:'Medellín',     status:'active',    statusLbl:'✓ Activo',    date:'28/02/2026' },
    { name:'Ana Silva',      role:'prestador', roleLbl:'🔧 Prestador', city:'Cali',         status:'pending',   statusLbl:'⏳ Pendiente', date:'27/02/2026' },
    { name:'Carlos López',   role:'cliente',   roleLbl:'👤 Cliente',   city:'Barranquilla', status:'active',    statusLbl:'✓ Activo',    date:'25/02/2026' },
    { name:'Pedro Ramírez',  role:'prestador', roleLbl:'🔧 Prestador', city:'Cartagena',    status:'suspended', statusLbl:'✗ Suspendido',date:'20/02/2026' },
    { name:'Rosa Mendoza',   role:'prestador', roleLbl:'🔧 Prestador', city:'Bogotá',       status:'active',    statusLbl:'✓ Activo',    date:'18/02/2026' },
    { name:'Luis Verde',     role:'prestador', roleLbl:'🔧 Prestador', city:'Medellín',     status:'pending',   statusLbl:'⏳ Pendiente', date:'15/02/2026' },
    { name:'Admin Super',    role:'admin',     roleLbl:'🛡️ Admin',     city:'Bogotá',       status:'active',    statusLbl:'✓ Activo',    date:'01/01/2026' },
];

const roleClass = { admin:'role-admin', prestador:'role-prestador', cliente:'role-cliente' };
const statusClass = { active:'status-active', pending:'status-pending', suspended:'status-suspended' };

let filteredUsers = [...users];
let sortAsc = true;

/* ─── Render tabla ─── */
function renderTable(list) {
    const tbody = document.getElementById('users-tbody');
    tbody.innerHTML = list.map(u => `
        <tr>
            <td style="font-weight:600;">${u.name}</td>
            <td><span class="role-badge ${roleClass[u.role]||''}">${u.roleLbl}</span></td>
            <td>${u.city}</td>
            <td><span class="${statusClass[u.status]||''}">${u.statusLbl}</span></td>
            <td>${u.date}</td>
            <td>
                <button class="btn btn-ghost btn-sm" onclick="toast('Editando a ${u.name}')">✏️</button>
                ${u.status !== 'suspended'
                    ? `<button class="btn btn-sm" style="background:#FEE2E2;color:var(--danger);" onclick="toast('${u.name} suspendido')">🚫</button>`
                    : `<button class="btn btn-ghost btn-sm" onclick="toast('${u.name} reactivado ✅')">✅</button>`
                }
            </td>
        </tr>
    `).join('');
}

/* ─── Filtro de búsqueda ─── */
function filterTable(q) {
    filteredUsers = q
        ? users.filter(u => u.name.toLowerCase().includes(q.toLowerCase()) || u.city.toLowerCase().includes(q.toLowerCase()))
        : [...users];
    renderTable(filteredUsers);
}

/* ─── Ordenar tabla ─── */
function sortTable(col) {
    filteredUsers.sort((a, b) => sortAsc
        ? a[col].localeCompare(b[col])
        : b[col].localeCompare(a[col])
    );
    sortAsc = !sortAsc;
    renderTable(filteredUsers);
}

/* ─── Bar chart mensual ─── */
const monthData = [
    { month:'Ene', val:42 }, { month:'Feb', val:58 }, { month:'Mar', val:35 },
    { month:'Abr', val:72 }, { month:'May', val:89 }, { month:'Jun', val:64 },
    { month:'Jul', val:95 }, { month:'Ago', val:81 }, { month:'Sep', val:67 },
    { month:'Oct', val:78 }, { month:'Nov', val:102 }, { month:'Dic', val:89 },
];

function renderChart() {
    const max = Math.max(...monthData.map(d => d.val));
    const chart = document.getElementById('bar-chart');
    chart.innerHTML = monthData.map(d => `
        <div class="bar-wrap">
            <div class="bar" style="height:${(d.val/max)*100}px;">
                <div class="bar-tooltip">${d.val} pedidos</div>
            </div>
            <div class="bar-label">${d.month}</div>
        </div>
    `).join('');
}

/* ─── Contador animado ─── */
function animateCounter(id, target, prefix='', suffix='') {
    const el = document.getElementById(id);
    if (!el) return;
    const num = parseInt(target.replace(/[^0-9]/g,''));
    let current = 0;
    const step = Math.ceil(num / 40);
    const timer = setInterval(() => {
        current = Math.min(current + step, num);
        el.textContent = prefix + current.toLocaleString() + suffix;
        if (current >= num) clearInterval(timer);
    }, 30);
}

/* ─── Init ─── */
renderTable(users);
renderChart();
setTimeout(() => {
    animateCounter('stat-users', '1247');
    animateCounter('stat-workers', '342');
    animateCounter('stat-orders', '89');
}, 200);
