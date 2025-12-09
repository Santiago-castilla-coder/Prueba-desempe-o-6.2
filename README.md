# 🛠️ TechHelpDesk – Backend REST API  
Sistema de soporte técnico construido con **NestJS + TypeORM + PostgreSQL**

---

## 👤 Información del desarrollador
**Nombre:** Santiago Josue Castilla Campo  
**Clan:** Tayrona  

---

# 📘 Descripción General

**TechHelpDesk** es una API REST modular diseñada para administrar tickets de soporte técnico entre usuarios, técnicos y administradores.  
Incluye:

- Autenticación mediante **JWT**
- Autorización por **roles**
- **Interceptors**, **Guards** y **Decorators** personalizados
- **Seeders automáticos** con carga desde archivos CSV
- **Swagger** completamente documentado
- **Pruebas unitarias** con Jest
- Arquitectura modular profesional

Cumple completamente con los requisitos de la **Prueba de Desempeño – NestJS y TypeORM**.

---

# 🧩 Diagrama Entidad–Relación (ERD)

![Diagrama ER](./doc/entity-relation-image.png)
---

# 📦 Tecnologías Utilizadas

| Tecnología | Propósito |
|-----------|-----------|
| **NestJS** | Framework backend |
| **TypeORM** | ORM para PostgreSQL |
| **PostgreSQL** | Base de datos |
| **JWT** | Autenticación segura |
| **Swagger** | Documentación |
| **CSV Seeders** | Poblado automático |
| **Jest** | Testing |

---

# 📁 Arquitectura del Proyecto

```bash
src/
 ├── auth/
 ├── categories/
 ├── clients/
 ├── technicians/
 ├── tickets/
 ├── users/
 ├── common/
 │     ├── guards/
 │     ├── decorators/
 │     └── interceptors/
 └── database/
        ├── csv/
        └── seeders/
```

---

# ⚙️ Instalación

## 1. Clonar el repositorio

```bash
git clone https://github.com/Santiago-castilla-coder/Prueba-desempe-o-6.2

```

## 2. Instalar dependencias

```bash
npm install
```

## 3. Configurar variables de entorno

Crear archivo `.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgress
DB_NAME=postgres
DB_SCHEMA=public

JWT_SECRET=your-jwt-secret
JWT_EXPIRES=1d
```

---

# ▶️ Ejecutar el servidor

```bash
npm run start
```

Servidor:

```
http://localhost:3000
```

Swagger:

```
http://localhost:3000/api/docs
```

---

# 🌱 Seeders Automáticos desde CSV

Si la base está vacía:

```
🔍 Database empty → Running CSV seeders...
✔ Users seeded
✔ Technicians seeded
✔ Clients seeded
✔ Categories seeded
✔ Tickets seeded
```

Si ya tiene datos:

```
✔ Database already populated → Seed skipped
```

Archivos CSV deben estar en:

```
src/database/csv/
```

---

# 🔐 Roles del Sistema

| Rol | Permisos |
|-----|----------|
| **ADMIN** | Control total |
| **TECHNICIAN** | Gestiona tickets asignados |
| **CLIENT** | Crea y revisa sus tickets |

---

# 📌 Endpoints Principales

### Autenticación
```
POST /auth/register
POST /auth/login
```

### Tickets
```
POST   /tickets
PATCH  /tickets/:id/status
GET    /tickets/client/:id
GET    /tickets/technician/:id
GET    /tickets/:id
```

### Usuarios (ADMIN)
```
POST   /users
GET    /users
GET    /users/:id
PATCH  /users/:id
DELETE /users/:id
```

---

# 🧪 Pruebas Unitarias (Jest)

Ejecutar pruebas:

```bash
npm run test
```

Cobertura:

```bash
npm run test:cov
```

Mínimo requerido: **40% o más** (proyecto supera este valor).

---

# 🗄️ Dump SQL

[Descargar Base de Datos (SQL Dump)](./doc/techhelpdesk_dump.sql)

---

# ✔️ Estado Final

- API completamente funcional  
- Seguridad mediante JWT + Roles  
- Interceptors y filtros globales  
- Seeders automáticos  
- Swagger documentado  
- Pruebas unitarias exitosas  
- Arquitectura modular mantenible  

---

# ✨ Autor

**Santiago Josue Castilla Campo – Clan Tayrona**  
_Prueba de Desempeño Backend – NestJS & TypeORM_
