# OMS MVP — Frontend

Frontend mínimo en React + TypeScript para el Mini Order Management System. Pensado para deploy en EC2 con Ansible y entornos QA/PROD.

## Requisitos

- Node.js >= 18
- Backend OMS corriendo (por defecto `http://localhost:3000`)

## Desarrollo local

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Opcional: crear `.env` con la URL del backend:
   ```bash
   cp .env.example .env
   # Si no defines VITE_API_URL, en dev se usa el proxy hacia http://localhost:3000
   ```
3. Levantar el backend (en otra terminal):
   ```bash
   cd ../backend && npm run dev
   ```
4. Levantar el frontend:
   ```bash
   npm run dev
   ```
   Abre http://localhost:5173

## Variables de entorno

| Variable        | Uso |
|-----------------|-----|
| `VITE_API_URL`  | URL base del API (sin barra final). En dev vacía = proxy a localhost:3000. En build (QA/PROD) debe inyectarse en el build (ej. Ansible/CI). |

No uses IPs, URLs ni puertos hardcodeados; todo debe venir de configuración o env.

## Build para QA/PROD

```bash
# Ejemplo con URL de API para el build
VITE_API_URL=https://api.qa.ejemplo.com npm run build
```

El resultado queda en `dist/`. Servir con Nginx (o similar) en EC2; el backend puede estar en otro host o detrás del mismo Nginx por path.

## Estructura

```
src/
  api/client.ts     # Cliente HTTP (fetch), base URL desde env
  components/       # ProductList, ProductForm, OrderList, OrderForm, OrderDetail
  pages/            # Products, Orders
  types/index.ts    # Tipos alineados con el backend
  App.tsx, main.tsx
```

## Funcionalidad

- **Productos:** listar, crear.
- **Órdenes:** crear (con líneas producto/cantidad), listar, ver estado/detalle de una orden.

Sin Redux/Zustand/MobX, sin frameworks UI pesados, sin autenticación. Solo React, TypeScript, hooks y Fetch.
