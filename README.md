# 🛠️ TechHelpDesk – REST API Backend
Technical support system built with **NestJS + TypeORM + PostgreSQL**

---

## 👤 Developer Information
**Name:** Santiago Josue Castilla Campo
**Clan:** Tayrona

---

# 📘 General Description

**TechHelpDesk** is a modular REST API designed to manage technical support tickets between users, technicians, and administrators.

It includes:

- Authentication via **JWT**
- Authorization by **roles**
- Custom **Interceptors**, **Guards**, and **Decorators**
- Automatic **Seeders** with CSV file loading
- Fully documented **Swagger**
- **Unit tests** with Jest
- Professional modular architecture

It fully meets the requirements of the **Performance Test – NestJS and TypeORM**.

---

# 🧩 Entity-Relationship Diagram (ERD)

![ER Diagram](./doc/entity-relation-image.png)
---

# 📦 Technologies Used

| Technology | Purpose |

-----------|-----------|

**NestJS** | Backend Framework |

**TypeORM** | ORM for PostgreSQL |

**PostgreSQL** | Database |

**JWT** | Secure Authentication |

**Swagger** | Documentation |

**CSV Seeders** | Automatic Population |

**Jest** | Testing |


---

# 📁 Project Architecture

```bash
src/ 
├── auth/ 
├── categories/ 
├── clients/ 
├── technicians/ 
├── tickets/ 
├── users/ 
├── common/ 
│ ├── guards/ 
│ ├── decorators/ 
│ └── interceptors/ 
└── database/ 
├── csv/ 
└── seeders/
```

---

# ⚙️ Installation

## 1. Clone the repository

```bash
git clone https://github.com/Santiago-castilla-coder/Prueba-desempe-o-6.2

```

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Create `.env` file:

```send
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

# ▶️ Run the server

```bash
npm run start
```

Server:

```
http://localhost:3000
```

Swagger:

```
http://localhost:3000/api/docs
```

---

# 🌱 Automatic Seeders from CSV

If the base is empty:

```
🔍 Database empty → Running CSV seeders...
✔ Users seeded
✔ Technicians seeded
✔ Clients seeded
✔ Categories seeded
✔ Tickets seeded
```

If you already have data:

```
✔ Database populated already → Seed skipped
```

CSV files must be in:

```
src/database/csv/
```

---

# 🔐 System Roles

| Role | Permissions |

-----|----------|

**ADMIN** | Full control |

| **TECHNICIAN** | Manages assigned tickets |

| **CLIENT** | Creates and reviews their tickets |

---

# 📌 Main Endpoints

### Authentication
```
POST /auth/register
POST /auth/login
```

### Tickets
```
POST /tickets
PATCH /tickets/:id/status
GET /tickets/client/:id
GET /tickets/technician/:id
GET /tickets/:id
```

### Users (ADMIN)
```
POST /users
GET /users
GET /users/:id
PATCH /users/:id
DELETE /users/:id
```

---

# 🧪 Unit Tests (Jest)

Run tests:

```bash
npm run test
```

Coverage:

```bash
npm run test:cov
```

Minimum required: **40% or more** (project exceeds this value).

---

# 🗄️ SQL Dump

[Download Database (SQL Dump)](./doc/techhelpdesk_dump.sql)

---

# ✔️ Final State

- Fully functional API
- Security using JWT + Roles
- Global interceptors and filters
- Automatic seeders
- Documented Swagger
- Successful unit tests
- Maintainable modular architecture

---

# ✨ Author

**Santiago Josue Castilla Campo – Clan Tayrona**
_Backend Performance Test – NestJS & TypeORM_