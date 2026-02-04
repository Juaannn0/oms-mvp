/**
 * Entidad de dominio: Producto
 * Sin dependencias de Prisma ni infraestructura.
 */

export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  sku: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateProductInput = {
  name: string;
  description?: string;
  price: number;
  sku?: string;
};
