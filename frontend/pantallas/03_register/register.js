let regRole = null;

/* ───────── INIT ───────── */
document.addEventListener("DOMContentLoaded", () => {
    loadTiposDocumento();
    loadDepartamentos();
});

/* ───────── TOAST ───────── */
function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

/* ───────── ROLE SELECTION ───────── */
function setRegisterRole(role) {

    regRole = role;

    document.getElementById('register-step-role').style.display = 'none';
    document.getElementById('register-step-form').style.display = '';

    document.getElementById('register-subtitle').textContent =
        role === 'prestador' ? '👷 Profesional' : '🏠 Cliente';

    document.getElementById('reg-cats-wrap').style.display =
        role === 'prestador' ? '' : 'none';

    document.getElementById('cliente-fields').style.display =
        role === 'cliente' ? '' : 'none';

    document.getElementById('profesional-fields').style.display =
        role === 'prestador' ? '' : 'none';
}

/* ───────── TIPOS DOC ───────── */
function loadTiposDocumento() {
    fetch("http://localhost/kstore/backend/api/tipo_documento.php")
        .then(r => r.json())
        .then(data => {
            const sel = document.getElementById("reg-tipo-doc");
            sel.innerHTML = `<option value="">Seleccione...</option>`;

            data.forEach(d => {
                sel.innerHTML += `<option value="${d.id_tipo_documento}">${d.nombre}</option>`;
            });
        });
}

/* ───────── DEPARTAMENTOS ───────── */
function loadDepartamentos() {
    fetch("http://localhost/kstore/backend/api/departamentos.php")
        .then(r => r.json())
        .then(data => {
            const sel = document.getElementById("reg-depto");
            sel.innerHTML = `<option value="">Seleccione...</option>`;

            data.forEach(d => {
                sel.innerHTML += `<option value="${d.id_departamento}">${d.nombre}</option>`;
            });
        });
}

/* ───────── MUNICIPIOS ───────── */
function loadMunicipios(depId) {
    fetch(`http://localhost/kstore/backend/api/municipios.php?id_departamento=${depId}`)
        .then(r => r.json())
        .then(data => {
            const sel = document.getElementById("reg-muni");
            sel.innerHTML = `<option value="">Seleccione...</option>`;

            data.forEach(m => {
                sel.innerHTML += `<option value="${m.id_municipio}">${m.nombre}</option>`;
            });
        });
}

/* evento depto */
document.getElementById("reg-depto").addEventListener("change", function () {
    loadMunicipios(this.value);
});

/* ───────── REGISTER FINAL ───────── */
function finishRegister() {

    const data = {
        nombres: document.getElementById("reg-nombres").value,
        apellido1: document.getElementById("reg-apellido1").value,
        apellido2: document.getElementById("reg-apellido2").value,

        email: document.getElementById("reg-email").value,
        telefono: document.getElementById("reg-phone").value,
        password: document.getElementById("reg-pass").value,

        tipo_doc: document.getElementById("reg-tipo-doc").value,
        documento: document.getElementById("reg-doc").value,

        departamento: document.getElementById("reg-depto").value,
        municipio: document.getElementById("reg-muni").value,

        direccion: regRole === "cliente"
            ? document.getElementById("reg-direccion").value
            : null,

        descripcion: regRole === "prestador"
            ? document.getElementById("reg-desc").value
            : null,

        rol: regRole === "cliente" ? 2 : 3
    };

    fetch("http://localhost/kstore/backend/api/register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(r => r.json())
    .then(res => {

        if (res.success) {
            toast("🎉 Registro exitoso");

            setTimeout(() => {
                window.location.href = "../02_login/login.html";
            }, 1200);

        } else {
            toast("❌ " + res.message);
        }
    })
    .catch(() => toast("❌ Error servidor"));
}