/* ══════════════════════════════════════
   pedidos.js — Lógica de Pedidos
══════════════════════════════════════ */

const ROUTES = {
    home:'../04_home/home.html', search:'../05_search/search.html',
    messages:'../06_mensajes/mensajes.html', profile:'../08_perfil/perfil.html',
    notifications:'../10_notificaciones/notificaciones.html',
    publish:'../11_publicar/publicar.html', settings:'../12_configuracion/configuracion.html',
    welcome:'../01_welcome/welcome.html',
};

function toast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
function nav(page) { if(ROUTES[page]) window.location.href=ROUTES[page]; }
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }

function renderOrdersList() {
    const container = document.getElementById('orders-list-web');
    if (!container) return;
    const statusColors = {
        pending:'status-pending', confirmed:'status-confirmed',
        completed:'status-completed', cancelled:'status-cancelled'
    };
    container.innerHTML = orders.map(o => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-status ${statusColors[o.status]}">${o.statusLabel}</span>
                <span style="font-size:12px;color:var(--text-light);">${o.date}</span>
            </div>
            <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
                <div style="font-size:32px;">${o.emoji}</div>
                <div>
                    <div style="font-size:16px;font-weight:700;">${o.service}</div>
                    <div style="font-size:13px;color:var(--purple);">${o.worker}</div>
                </div>
                <div style="margin-left:auto;font-size:22px;font-weight:800;color:var(--purple);">${o.total}</div>
            </div>
            <div class="order-row"><span>📅 Fecha</span><strong>${o.date}</strong></div>
            <div class="order-row"><span>🕒 Hora</span><strong>${o.time}</strong></div>
            <div class="order-row"><span>🔖 Referencia</span><strong style="font-size:11px;">${o.ref}</strong></div>
            <div style="display:flex;gap:8px;margin-top:14px;">
                <button class="btn btn-ghost btn-sm" onclick="toast('Abriendo chat con ${o.worker}')">💬 Chat</button>
                ${o.status==='completed'
                    ? `<button class="btn btn-outline btn-sm" onclick="toast('Reseña enviada ⭐')">⭐ Calificar</button>`
                    : o.status!=='cancelled'
                        ? `<button class="btn btn-sm" style="background:#FEE2E2;color:var(--danger);" onclick="toast('Reserva cancelada')">Cancelar</button>`
                        : ''
                }
                <button class="btn btn-purple btn-sm" style="margin-left:auto;"
                        onclick="toast('Abriendo detalles del pedido...')">Ver detalles →</button>
            </div>
        </div>
    `).join('');
}

/* ─── Init ─── */
renderOrdersList();
