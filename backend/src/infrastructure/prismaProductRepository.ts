/**
 * Adaptador Prisma para ProductRepository.
 * Mapea modelos Prisma a entidades de dominio.
 */

import { PrismaClient } from "@prisma/client";
import type { Product, CreateProductInput } from "../domain/product";
import type { ProductRepository } from "../application/ports";

function toDomain(p: { id: number; name: string; description: string | null; price: { toNumber(): number }; sku: string | null; createdAt: Date; updatedAt: Date }): Product {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: typeof p.price === "object" && "toNumber" in p.price ? (p.price as { toNumber(): number }).toNumber() : Number(p.price),
    sku: p.sku,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
  };
}

export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: CreateProductInput): Promise<Product> {
    const created = await this.prisma.product.create({
      data: {
        name: data.name,
        description: data.description ?? null,
        price: data.price,
        sku: data.sku ?? null,
      },
    });
    return toDomain(created);
  }

  async findAll(): Promise<Product[]> {
    const list = await this.prisma.product.findMany({ orderBy: { id: "asc" } });
    return list.map(toDomain);
  }

  async findById(id: number): Promise<Product | null> {
    const p = await this.prisma.product.findUnique({ where: { id } });
    return p ? toDomain(p) : null;
  }
}
