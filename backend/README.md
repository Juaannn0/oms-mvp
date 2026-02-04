# Backend Mini OMS

API REST del MVP. Ver **[README principal del proyecto](../README.md)** para la guía de inicio rápido (Docker, dependencias, migraciones, desarrollo y seed).

## Estructura

- `src/domain` – Entidades y tipos (Product, Order, OrderStatus)
- `src/application` – Casos de uso (ProductService, OrderService) y puertos (repositorios)
- `src/infrastructure` – Adaptadores Prisma (implementación de repositorios)
- `src/interfaces/http` – Rutas Express (productos, órdenes)
- `src/app.ts` – Montaje de Express
- `src/server.ts` – Arranque del servidor (puerto desde `process.env.PORT`)

Configuración vía variables de entorno (`.env`); ver `.env.example`.
