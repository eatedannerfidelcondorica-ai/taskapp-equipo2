# 🚀 TaskApp | Gestor Inteligente de Tareas

<div align="center">

### 📝 Aplicación Web para Gestión de Tareas

Sistema desarrollado por el **Equipo 2 - UNIFRANZ** como proyecto académico de **Ingeniería de Software**.

🌐 **Demo en vivo:** https://taskapp-equipo2.vercel.app

![Status](https://img.shields.io/badge/Estado-Funcional-success)
![NodeJS](https://img.shields.io/badge/Node.js-Backend-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)
![License](https://img.shields.io/badge/Licencia-Académica-orange)

</div>

---

# 📖 Descripción

**TaskApp** es una aplicación web diseñada para facilitar la organización y seguimiento de tareas personales mediante una interfaz intuitiva y moderna.

Permite a los usuarios registrarse, iniciar sesión y administrar sus actividades de manera eficiente, incorporando prioridades, filtros y estadísticas en tiempo real.

El objetivo principal del proyecto es aplicar conceptos de desarrollo web, bases de datos, autenticación de usuarios y despliegue en la nube.

---

# ✨ Características Principales

### 🔐 Gestión de Usuarios

* Registro de nuevos usuarios.
* Inicio y cierre de sesión seguro.
* Contraseñas protegidas mediante **bcrypt**.

### 📋 Gestión de Tareas

* Crear tareas.
* Editar tareas existentes.
* Eliminar tareas.
* Marcar tareas como completadas.

### 🎯 Organización Inteligente

* Prioridad **Alta**, **Media** y **Baja**.
* Filtro por estado.
* Filtro por prioridad.
* Visualización ordenada de tareas.

### 📊 Estadísticas

* Total de tareas.
* Tareas completadas.
* Tareas pendientes.
* Actualización en tiempo real.

### 📱 Diseño Responsive

* Compatible con computadoras.
* Compatible con tablets.
* Compatible con dispositivos móviles.

---

# 🛠️ Tecnologías Utilizadas

| Tecnología | Uso                       |
| ---------- | ------------------------- |
| Node.js    | Entorno de ejecución      |
| Express.js | Servidor Backend          |
| PostgreSQL | Base de datos             |
| Supabase   | Servicio de Base de Datos |
| HTML5      | Estructura Frontend       |
| CSS3       | Diseño y estilos          |
| JavaScript | Interactividad            |
| Vercel     | Despliegue en la nube     |
| bcrypt     | Seguridad y cifrado       |

---

# 👨‍💻 Equipo de Desarrollo

| Integrante                      | Responsabilidad            |
| ------------------------------- | -------------------------- |
| Joel Octavio Castano Quispe     | Backend                    |
| Roberto Carlos Mendoza Chacolla | Frontend                   |
| Yeray Eleazar Tintaya Espejo    | Base de Datos              |
| Danner Fidel Condori Candia     | Despliegue y Documentación |
| Jeffert Marcelo Hamachi Acuña   | Testing y QA               |

---

# 📂 Estructura del Proyecto

```text
taskapp/
│
├── api/
│   └── index.js
│
├── public/
│   ├── index.html
│   ├── dashboard.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── auth.js
│       └── dashboard.js
│
├── database.sql
├── vercel.json
├── package.json
├── .env.example
└── README.md
```

---

# ⚙️ Instalación Local

## 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/taskapp-equipo2.git
cd taskapp-equipo2
```

---

## 2️⃣ Instalar dependencias

```bash
npm install
```

---

## 3️⃣ Configurar variables de entorno

Crear un archivo `.env` basado en `.env.example`

```env
DATABASE_URL=tu_url_de_supabase
SESSION_SECRET=tu_clave_secreta
PORT=3000
```

---

## 4️⃣ Configurar la Base de Datos

1. Crear un proyecto en Supabase.
2. Abrir SQL Editor.
3. Ejecutar el archivo:

```sql
database.sql
```

4. Copiar la cadena de conexión PostgreSQL.

---

## 5️⃣ Ejecutar el proyecto

```bash
npm run dev
```

Abrir:

```text
http://localhost:3000
```

---

# ☁️ Despliegue en Vercel

## Método Web (Recomendado)

1. Ingresar a Vercel.
2. Seleccionar **New Project**.
3. Importar el repositorio desde GitHub.
4. Configurar las variables:

```env
DATABASE_URL=tu_connection_string
SESSION_SECRET=tu_clave_secreta
```

5. Presionar **Deploy**.

---

## Método CLI

```bash
npm install -g vercel
vercel --prod
```

---

# 🔑 Variables de Entorno

| Variable       | Descripción                      |
| -------------- | -------------------------------- |
| DATABASE_URL   | Conexión PostgreSQL de Supabase  |
| SESSION_SECRET | Clave de seguridad para sesiones |
| PORT           | Puerto local de ejecución        |

---

# 🔒 Seguridad

El sistema implementa:

* Cifrado de contraseñas mediante bcrypt.
* Validación de credenciales.
* Gestión de sesiones.
* Protección de rutas autenticadas.

---

# 📸 Capturas del Sistema

### 🔐 Pantalla de Login

![Vercel](https://www.mitrais.com/news-updates/how-to-deploy-next-js-with-vercel/)


# 🎓 Proyecto Académico

Desarrollado para la asignatura de **Ingeniería de Software**.

🏫 Universidad Privada Franz Tamayo – UNIFRANZ
📍 Campus El Alto
📅 Gestión 2026

---

# 📄 Licencia

Este proyecto fue desarrollado con fines académicos y educativos.

© 2026 Equipo 2 - UNIFRANZ
