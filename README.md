# Mini OMS (Order Management System) – MVP

Backend del MVP de un Order Management System. Desarrollado para ejecutarse localmente en esta fase, con diseño preparado para despliegue en AWS (EC2 + Ansible) y futura dockerización.

## Stack

- **Runtime:** Node.js 18+
- **Lenguaje:** TypeScript
- **Framework:** Express.js
- **ORM:** Prisma
- **Base de datos:** MySQL 8.0 (local con Docker; futuro RDS en AWS)
- **Tests:** Jest

## Estructura del backend

```
backend/
├── src/
│   ├── domain/          # Entidades y tipos de negocio (sin dependencias externas)
│   ├── application/     # Casos de uso y puertos (servicios + interfaces de repositorio)
│   ├── infrastructure/  # Adaptadores Prisma (implementación de repositorios)
│   ├── interfaces/      # HTTP (rutas Express)
│   ├── app.ts           # Configuración de Express
│   └── server.ts        # Punto de entrada (puerto, env)
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── tests/
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

La configuración (puerto, `DATABASE_URL`, etc.) se lee siempre de **variables de entorno**; no hay credenciales hardcodeadas.

---

## Guía de inicio rápido (desarrollo local)

### 1. Levantar la base de datos con Docker

Desde la **raíz del proyecto** (donde está `docker-compose.yaml`):

```bash
docker compose up -d
```

Comprueba que el contenedor esté en marcha:

```bash
docker compose ps
```

Opcional: esperar a que MySQL acepte conexiones (healthcheck). Si las migraciones fallan por conexión, espera unos segundos y vuelve a ejecutarlas.

### 2. Instalar dependencias del backend

```bash
cd backend
npm install
```

### 3. Configurar variables de entorno

Copia el ejemplo y ajusta si usas otro usuario/contraseña/puerto:

```bash
cp .env.example .env
```

El `.env` por defecto apunta a `localhost:3306` con usuario `oms_user` y base `oms_db`, coherente con el `docker-compose.yaml`.

### 4. Generar cliente Prisma y ejecutar migraciones

```bash
npm run prisma:generate
npm run prisma:migrate
```

Cuando pida nombre de migración, puedes usar por ejemplo: `init`.

### 5. (Opcional) Ejecutar el seed

Para tener productos de prueba ya creados:

```bash
npm run prisma:seed
```

### 6. Iniciar la aplicación en modo desarrollo

```bash
npm run dev
```

La API quedará disponible en **http://localhost:3000** (o el `PORT` que tengas en `.env`).

---

## Endpoints REST

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/health` | Health check |
| POST | `/products` | Crear producto (body: `name`, `price`; opcionales: `description`, `sku`) |
| GET | `/products` | Listar productos |
| POST | `/orders` | Crear orden (body: `items`: `[{ productId, quantity }]`) |
| GET | `/orders` | Listar órdenes |
| PATCH | `/orders/:id/status` | Cambiar estado (body: `status`: `PENDING` \| `CONFIRMED` \| `SHIPPED` \| `DELIVERED` \| `CANCELLED`) |

### Ejemplos con curl

```bash
# Health
curl http://localhost:3000/health

# Listar productos (tras el seed)
curl http://localhost:3000/products

# Crear producto
curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Laptop","price":999.99,"sku":"LAP-001"}'

# Crear orden (usa productId 1 y 2 si hiciste seed)
curl -X POST http://localhost:3000/orders -H "Content-Type: application/json" -d '{"items":[{"productId":1,"quantity":2},{"productId":2,"quantity":1}]}'

# Listar órdenes
curl http://localhost:3000/orders

# Cambiar estado de la orden 1
curl -X PATCH http://localhost:3000/orders/1/status -H "Content-Type: application/json" -d '{"status":"CONFIRMED"}'
```

---

## Tests

```bash
cd backend
npm test
```

Tests unitarios con Jest, centrados en la capa de aplicación (servicios con repositorios mockeados) y dominio. No requieren base de datos.

---

## Scripts útiles

| Script | Uso |
|--------|-----|
| `npm run dev` | Servidor en modo desarrollo (ts-node-dev) |
| `npm run build` | Compilar TypeScript a `dist/` |
| `npm start` | Ejecutar `dist/server.js` (producción) |
| `npm run prisma:migrate` | Migraciones en desarrollo |
| `npm run prisma:migrate:deploy` | Migraciones en despliegue (CI/Ansible) |
| `npm run prisma:seed` | Ejecutar seed |
| `npm run prisma:studio` | Abrir Prisma Studio |
| `npm test` | Tests unitarios con Jest |

---

## Próximas fases (referencia)

- **Fase 2:** Infraestructura en AWS con Terraform (VPC, EC2, RDS, etc.).
- **Fase 3:** Configuración y despliegue con Ansible (instalar Node, clonar repo, migraciones, variables de entorno).
- Opcional: Dockerizar la app y desplegar con ECS/EKS o con Ansible en EC2.

Este backend está preparado para que la configuración siga viniendo de variables de entorno y el despliegue sea repetible (migraciones con `prisma migrate deploy`, sin credenciales en código).
