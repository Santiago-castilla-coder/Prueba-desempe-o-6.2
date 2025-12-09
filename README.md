# 🛠️ TechHelpDesk – Sistema de Soporte Técnico  
Backend REST API – NestJS + TypeORM + PostgreSQL

---

## 👤 Información del Coder  
**Nombre:** Santiago Josue Castilla Campo  
**Clan:** Tayrona  

---

# 📘 Descripción General

**TechHelpDesk** es una API REST diseñada para administrar tickets de soporte técnico en organizaciones con múltiples usuarios y roles.  
Incluye:

- Autenticación JWT  
- Roles (Admin, Técnico, Cliente)  
- Interceptores, Guards, Decorators personalizados  
- Seeder automático desde CSV  
- Documentación Swagger  
- Pruebas unitarias Jest  
- Arquitectura modular por dominios  

Este proyecto cumple todos los criterios solicitados en la **Prueba de Desempeño – Módulo NestJS y TypeORM**.

---

# 🧩 Modelo Entidad–Relación (ERD)

Para mostrar el diagrama dentro del README, coloca la imagen en el repositorio y enlázala así:

![Diagrama ER](./diagram_erd.png)

> Exporta tu diagrama desde Draw.io como **diagram_erd.png** y colócalo en la raíz del proyecto.

---

# 📦 Tecnologías Utilizadas

| Tecnología | Propósito |
|-----------|-----------|
| **NestJS** | Framework backend |
| **TypeORM** | ORM para PostgreSQL |
| **PostgreSQL** | Base de datos |
| **JWT** | Autenticación |
| **Swagger** | Documentación |
| **CSV Seeders** | Poblar base de datos |
| **Jest** | Pruebas unitarias |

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

## 1. Clonar

```bash
git clone https://github.com/tu_usuario/techhelpdesk.git
cd techhelpdesk
```

## 2. Instalar dependencias

```bash
npm install
```

## 3. Configurar el archivo `.env`

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=santiago
DB_PASS=su683021
DB_NAME=api_rest
DB_SCHEMA=public

JWT_SECRET=1g1t3g4h4hh2h4hjh4jhh4jhh6e9899dhhdj1p03
JWT_EXPIRES=1d
```

---

# ▶️ Ejecutar el backend

```bash
npm run start
```

Servidor:

```text
http://localhost:3000
```

Swagger:

```text
http://localhost:3000/api/docs
```

---

# 🌱 Seeders Automáticos desde CSV

El sistema carga automáticamente la base de datos **solo si está vacía**.

Los archivos deben estar en:

```text
src/database/csv/
```

Archivos esperados:

- users.csv  
- technicians.csv  
- clients.csv  
- categories.csv  
- tickets.csv 
Si la BD está vacía:

```text
🔍 Database empty → Running CSV seeders...
✔ Users seeded
✔ Technicians seeded
✔ Clients seeded
✔ Categories seeded
✔ Tickets seeded
```

Si ya hay datos:

```text
✔ Database already populated → Seeders skipped.
```

---

# 🔐 Roles del Sistema

| Rol | Permisos |
|-----|----------|
| **Admin** | CRUD completo de todo |
| **Technician** | Ver y actualizar tickets asignados |
| **Client** | Crear tickets y ver historial |

---

# 📌 Endpoints Principales

## Autenticación

```http
POST /auth/register
POST /auth/login
```

## Tickets

```http
POST   /tickets
PATCH  /tickets/:id/status
GET    /tickets/client/:id
GET    /tickets/technician/:id
GET    /tickets/:id
```

## Usuarios (Admin)

```http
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

Mostrar cobertura:

```bash
npm run test:cov
```

Debe incluir:

- ✔ Prueba creación de ticket  
- ✔ Prueba cambio de estado  
- ✔ Cobertura ≥ 40%  

---

# 🗄️ Generar dump SQL

```bash
pg_dump -U santiago -d api_rest > techhelpdesk_dump.sql
```

Incluye ese archivo en la entrega final.

---

# ✔️ Estado Final del Proyecto

- API funcional  
- Validaciones y reglas implementadas  
- Autenticación JWT  
- Roles y Guards  
- Interceptor global  
- Swagger completo  
- Seeders automáticos  
- Pruebas unitarias Jest  
- Arquitectura modular por dominios  

---

# ✨ Autor  

**Santiago Josue Castilla Campo – Clan Tayrona**  
_Prueba de Desempeño Backend con NestJS y TypeORM_