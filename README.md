# TaskApp 📝

Aplicación web de gestión de tareas con autenticación de usuarios, desarrollada por el **Equipo 2 de UNIFRANZ** como parte de la asignatura de Ingeniería de Software.

**🔗 Demo en vivo:** [https://taskapp-equipo2.vercel.app](https://taskapp-equipo2.vercel.app)

---

## 👥 Integrantes

| Nombre | Rol |
|---|---|
| Joel Octavio Castano Quispe | Desarrollador Backend |
| Roberto Carlos Mendoza Chacolla | Desarrollador Frontend |
| Yeray Eleazar Tintaya Espejo | Base de Datos |
| Danner Fidel Condori Candia | Despliegue / Documentación |
| Jeffert Marcelo Hamachi Acuña | Testing / QA |

---

## 🛠️ Tecnologías

- **Backend:** Node.js + Express
- **Base de datos:** PostgreSQL (Supabase)
- **Frontend:** HTML5, CSS3, JavaScript Vanilla
- **Despliegue:** Vercel

---

## ✨ Funcionalidades

- ✅ Registro e inicio de sesión de usuarios (contraseñas encriptadas con bcrypt)
- ✅ Crear, editar y eliminar tareas
- ✅ Marcar tareas como completadas
- ✅ Prioridades: Alta, Media, Baja
- ✅ Filtros por estado y prioridad
- ✅ Estadísticas en tiempo real
- ✅ Diseño responsive

---

## 🚀 Despliegue en Vercel (paso a paso)

### 1. Requisitos previos
- Cuenta en [GitHub](https://github.com)
- Cuenta en [Vercel](https://vercel.com)
- Cuenta en [Supabase](https://supabase.com)

### 2. Configurar la base de datos (Supabase)

1. Crear nuevo proyecto en Supabase
2. Ir a **SQL Editor** y ejecutar el archivo `database.sql`
3. Ir a **Settings → Database** y copiar la **Connection String (URI)**

### 3. Clonar y preparar el proyecto

```bash
git clone https://github.com/tu-usuario/taskapp-equipo2.git
cd taskapp-equipo2
npm install
cp .env.example .env
# Editar .env con tu DATABASE_URL de Supabase
```

### 4. Probar localmente

```bash
npm run dev
# Abrir http://localhost:3000
```

### 5. Desplegar en Vercel

```bash
# Opción A: desde la web (recomendado)
# 1. Ir a vercel.com → New Project
# 2. Importar repositorio de GitHub
# 3. Agregar variables de entorno:
#    DATABASE_URL = tu connection string de Supabase
#    SESSION_SECRET = una clave secreta larga
# 4. Click en Deploy

# Opción B: CLI
npm i -g vercel
vercel --prod
```

---

## 🗂️ Estructura del proyecto

```
taskapp/
├── api/
│   └── index.js          # Servidor Express + rutas API
├── public/
│   ├── index.html         # Página login/registro
│   ├── dashboard.html     # Dashboard principal
│   ├── css/style.css      # Estilos
│   └── js/
│       ├── auth.js        # Lógica de autenticación
│       └── dashboard.js   # Lógica del dashboard
├── database.sql           # Script SQL de la base de datos
├── vercel.json            # Configuración de Vercel
├── package.json
└── .env.example
```

---

## 🔑 Variables de entorno

| Variable | Descripción |
|---|---|
| `DATABASE_URL` | URL de conexión PostgreSQL (Supabase) |
| `SESSION_SECRET` | Clave secreta para sesiones Express |
| `PORT` | Puerto local (opcional, default: 3000) |

---

## 📄 Licencia

Proyecto académico — UNIFRANZ Campus El Alto, 2026
