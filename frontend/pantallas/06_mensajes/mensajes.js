/* ══════════════════════════════════════
   mensajes.js — Lógica de Mensajes
══════════════════════════════════════ */

const ROUTES = {
    home:'../04_home/home.html', search:'../05_search/search.html',
    orders:'../07_pedidos/pedidos.html', profile:'../08_perfil/perfil.html',
    notifications:'../10_notificaciones/notificaciones.html',
    publish:'../11_publicar/publicar.html', settings:'../12_configuracion/configuracion.html',
    welcome:'../01_welcome/welcome.html',
};

let activeChatIdx = null;

function toast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
function nav(page) { if(ROUTES[page]) window.location.href=ROUTES[page]; }
function openSidebar()  { document.getElementById('sidebar')?.classList.add('open');    document.getElementById('overlay')?.classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('show'); }

/* ─── Render lista de chats ─── */
function renderChatList() {
    const list = document.getElementById('chat-list-web');
    if (!list) return;
    list.innerHTML = chatUsers.map((u, i) => `
        <div class="chat-item ${activeChatIdx===i?'active':''}" onclick="openChat(${i})">
            <div class="chat-avatar">${u.initials}</div>
            <div class="chat-info">
                <div class="chat-name">${u.name}</div>
                <div class="chat-preview">${u.preview}</div>
            </div>
            <div class="chat-meta">
                <div class="chat-time">${u.time}</div>
                ${u.unread ? `<div class="chat-unread">${u.unread}</div>` : ''}
            </div>
        </div>
    `).join('');
}

/* ─── Abrir chat ─── */
function openChat(idx) {
    activeChatIdx = idx;
    const u = chatUsers[idx];
    u.unread = 0;
    renderChatList();

    const win = document.getElementById('chat-window');
    win.innerHTML = `
        <div class="chat-window-header">
            <div class="chat-avatar" style="width:40px;height:40px;font-size:15px;">${u.initials}</div>
            <div>
                <div style="font-size:15px;font-weight:600;">${u.name}</div>
                <div class="chat-window-status">${u.online ? '🟢 En línea' : '⚪ Desconectado'}</div>
            </div>
            <div style="margin-left:auto;display:flex;gap:8px;">
                <button class="topbar-btn" onclick="toast('Llamando...')">📞</button>
                <button class="topbar-btn" onclick="toast('Videollamada...')">📹</button>
            </div>
        </div>
        <div class="chat-messages-area" id="chat-msgs-area-${idx}">
            ${u.msgs.map(m => `
                <div class="msg ${m.mine?'mine':'theirs'}">
                    ${!m.mine ? `<div class="chat-avatar" style="width:30px;height:30px;font-size:11px;">${u.initials}</div>` : ''}
                    <div class="msg-bubble">${m.text}</div>
                </div>
            `).join('')}
        </div>
        <div class="chat-input-area">
            <button style="background:none;border:none;font-size:20px;cursor:pointer;color:var(--text-light);" onclick="toast('Adjuntar archivo')">📎</button>
            <input class="chat-input" id="chat-text-input-${idx}" type="text"
                   placeholder="Escribe un mensaje..."
                   onkeypress="if(event.key==='Enter')sendMsg(${idx})">
            <button class="send-btn" onclick="sendMsg(${idx})">➤</button>
        </div>
    `;
    const area = document.getElementById(`chat-msgs-area-${idx}`);
    if (area) area.scrollTop = area.scrollHeight;
}

/* ─── Enviar mensaje ─── */
function sendMsg(idx) {
    const input = document.getElementById(`chat-text-input-${idx}`);
    if (!input || !input.value.trim()) return;
    const text = input.value.trim();
    chatUsers[idx].msgs.push({ mine:true, text });
    chatUsers[idx].preview = text;
    chatUsers[idx].time = 'Ahora';
    input.value = '';
    openChat(idx);

    setTimeout(() => {
        const replies = ['¡Entendido!','Claro, con gusto.','Te confirmo en un momento.','Perfecto, gracias!','Un momento por favor.'];
        const reply = replies[Math.floor(Math.random() * replies.length)];
        chatUsers[idx].msgs.push({ mine:false, text:reply });
        chatUsers[idx].preview = reply;
        openChat(idx);
    }, 1200);
}

/* ─── Init ─── */
renderChatList();
