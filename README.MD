# 🧾 K-STORE — Sistema de Servicios y Contratación

K-STORE es una plataforma web para la publicación, búsqueda y contratación de servicios entre clientes y profesionales.  
El sistema cuenta con autenticación por roles (Cliente, Profesional y Administrador), gestión de usuarios, servicios y pedidos.

---

## 🚀 Tecnologías utilizadas

- HTML5, CSS3, JavaScript (Frontend)
- PHP 8+ (Backend)
- MySQL (Base de datos)
- Fetch API (Comunicación frontend-backend)
- LocalStorage (Gestión de sesión en frontend)

---

## 📁 Estructura del proyecto


kstore/
│
├── backend/
│ ├── api/
│ │ ├── login.php
│ │ ├── register.php
│ │ ├── tipo_documento.php
│ │ ├── departamentos.php
│ │ ├── municipios.php
│ │ └── ...
│ ├── auth/
│ │ └── logout.php
│ └── config/
│ └── database.php
│
├── frontend/
│ ├── 01_welcome/
│ ├── 02_login/
│ ├── 03_register/
│ ├── 04_home/
│ ├── 05_search/
│ ├── 06_mensajes/
│ ├── 07_pedidos/
│ ├── 08_perfil/
│ ├── 10_notificaciones/
│ ├── 11_publicar/
│ └── 12_configuracion/
│
└── database/
└── kstore.sql


---

## ⚙️ Instalación del proyecto

### 1. Clonar o descargar el proyecto

```bash
git clone https://github.com/DaveCardona/K-Store.git

o descomprimir el ZIP en tu servidor local.

2. Configurar servidor local

Se recomienda usar:

XAMPP


Coloca el proyecto en:
htdocs/kstore

3. Importar base de datos
Abrir phpMyAdmin
Crear base de datos:
kstore
Importar el archivo:
/database/kstore.sql


4. Configurar conexión a base de datos

Editar:

backend/config/database.php

Ejemplo:

private $host = "localhost";
private $db_name = "kstore";
private $username = "root";
private $password = "";


5. Ejecutar proyecto

Abrir en navegador:

http://localhost/kstore/frontend/01_welcome/welcome.html
🔐 Sistema de roles

El sistema maneja 3 roles:

Rol	Descripción
👤 Cliente	Contrata servicios
👷 Profesional	Ofrece servicios
👑 Admin	Control total del sistema

🧪 Credenciales de prueba
👑 Admin
Email: admin@mail.com
Password: 123456
👤 Cliente
Email: cliente@mail.com
Password: 123456
👷 Profesional
Email: profesional@mail.com
Password: 123456



🧠 Funcionalidades principales

🔐 Autenticación
Login con validación por rol
Registro con selección de tipo de usuario
Control de sesión con LocalStorage + PHP Session

🧾 Registro avanzado
Tipo de documento (desde BD)
Departamento y municipio dinámicos
Dirección (solo cliente)
Descripción de servicio (solo profesional)

🏠 Home
Listado de servicios dinámico
Filtros por categoría
Detalle de servicio
Sistema de favoritos

🔒 Seguridad
Protección de rutas con sesión
Logout seguro
Validación de rol en backend


⚠️ Notas importantes
El backend debe ejecutarse en localhost/kstore
Asegurarse de tener Apache + MySQL activos
Las APIs deben responder en JSON
El frontend depende de fetch() hacia PHP

📌 Autor

Proyecto desarrollado como sistema de gestión de servicios tipo marketplace.
---
