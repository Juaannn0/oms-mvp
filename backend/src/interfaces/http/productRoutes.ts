/**
 * Rutas HTTP para productos.
 * Delega en ProductService; no contiene lógica de negocio.
 */

import { Router, Request, Response } from "express";
import type { ProductService } from "../../application/productService";

export function createProductRoutes(productService: ProductService): Router {
  const router = Router();

  router.post("/products", async (req: Request, res: Response) => {
    try {
      const { name, description, price, sku } = req.body;
      if (!name || price === undefined) {
        res.status(400).json({ error: "name y price son requeridos" });
        return;
      }
      const product = await productService.createProduct({
        name,
        description,
        price: Number(price),
        sku,
      });
      res.status(201).json(product);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al crear producto" });
    }
  });

  router.get("/products", async (_req: Request, res: Response) => {
    try {
      const products = await productService.listProducts();
      res.json(products);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al listar productos" });
    }
  });

  return router;
}
