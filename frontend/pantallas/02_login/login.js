function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

function togglePass() {
    const p = document.getElementById('login-pass');
    p.type = p.type === 'password' ? 'text' : 'password';
}

function loginUser() {

    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;

    const selectedRole = localStorage.getItem("selectedRole");

    if (!email || !pass) {
        toast('⚠️ Completa todos los campos');
        return;
    }

    fetch("http://localhost/kstore/backend/api/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email,
            password: pass,
            role: selectedRole
        })
    })
    .then(res => res.json())
    .then(data => {

        if (!data.success) {
            toast('❌ ' + data.message);
            return;
        }

        toast('✅ Bienvenido ' + data.user.nombres);

        localStorage.setItem("user", JSON.stringify(data.user));

        setTimeout(() => {
            window.location.href = '../04_home/home.html';
        }, 800);

    })
    .catch(err => {
        console.error(err);
        toast('❌ Error en servidor');
    });
}

/* LOGOUT */
function logout() {
    fetch("http://localhost/kstore/backend/auth/logout.php")
        .catch(() => {})
        .finally(() => {
            localStorage.removeItem("user");
            window.location.href = "../01_welcome/welcome.html";
        });
}