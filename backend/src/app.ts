/**
 * Configuración de Express (rutas, middleware).
 * Sin levantar el servidor; eso lo hace server.ts.
 * Facilita tests y futura integración con Ansible (mismo app, distinto puerto/env).
 */

import express from "express";
import cors from "cors";
import { prisma } from "./infrastructure/prisma";
import { PrismaProductRepository } from "./infrastructure/prismaProductRepository";
import { PrismaOrderRepository } from "./infrastructure/prismaOrderRepository";
import { ProductService } from "./application/productService";
import { OrderService } from "./application/orderService";
import { createProductRoutes } from "./interfaces/http/productRoutes";
import { createOrderRoutes } from "./interfaces/http/orderRoutes";

export function createApp(): express.Application {
  const app = express();
  app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:5173" }));
  app.use(express.json());

  const productRepo = new PrismaProductRepository(prisma);
  const orderRepo = new PrismaOrderRepository(prisma);
  const productService = new ProductService(productRepo);
  const orderService = new OrderService(orderRepo, productRepo);

  app.use(createProductRoutes(productService));
  app.use(createOrderRoutes(orderService));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "oms-mvp-backend" });
  });

  return app;
}
