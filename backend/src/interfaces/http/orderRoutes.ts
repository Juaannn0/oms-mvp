/**
 * Rutas HTTP para órdenes.
 * Delega en OrderService; no contiene lógica de negocio.
 */

import { Router, Request, Response } from "express";
import type { OrderService } from "../../application/orderService";
import type { OrderStatus } from "../../domain/order";

export function createOrderRoutes(orderService: OrderService): Router {
  const router = Router();

  router.post("/orders", async (req: Request, res: Response) => {
    try {
      const { items } = req.body;
      if (!Array.isArray(items) || items.length === 0) {
        res.status(400).json({ error: "items (array con productId y quantity) es requerido" });
        return;
      }
      const order = await orderService.createOrder({ items });
      res.status(201).json(order);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al crear orden" });
    }
  });

  router.get("/orders", async (_req: Request, res: Response) => {
    try {
      const orders = await orderService.listOrders();
      res.json(orders);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al listar órdenes" });
    }
  });

  router.patch("/orders/:id/status", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id, 10);
      const { status } = req.body as { status?: OrderStatus };
      if (Number.isNaN(id) || !status) {
        res.status(400).json({ error: "id (numérico) y status son requeridos" });
        return;
      }
      const order = await orderService.updateOrderStatus(id, status);
      if (!order) {
        res.status(404).json({ error: "Orden no encontrada o estado inválido" });
        return;
      }
      res.json(order);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al actualizar estado" });
    }
  });

  return router;
}
