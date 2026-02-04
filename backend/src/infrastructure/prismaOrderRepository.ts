/**
 * Adaptador Prisma para OrderRepository.
 * Mapea modelos Prisma a entidades de dominio.
 */

import { PrismaClient } from "@prisma/client";
import type { Order, CreateOrderInput, OrderStatus } from "../domain/order";
import type { OrderRepository } from "../application/ports";

function toNumber(v: unknown): number {
  if (typeof v === "number") return v;
  if (typeof v === "object" && v !== null && "toNumber" in v) return (v as { toNumber(): number }).toNumber();
  return Number(v);
}

function toDomainOrder(order: {
  id: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  items?: Array<{ id: number; orderId: number; productId: number; quantity: number; unitPrice: unknown }>;
}): Order {
  return {
    id: order.id,
    status: order.status as OrderStatus,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    items: order.items?.map((i) => ({
      id: i.id,
      orderId: i.orderId,
      productId: i.productId,
      quantity: i.quantity,
      unitPrice: toNumber(i.unitPrice),
    })),
  };
}

export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: CreateOrderInput): Promise<Order> {
    const created = await this.prisma.order.create({
      data: {
        status: "PENDING",
        items: {
          create: await Promise.all(
            data.items.map(async (item) => {
              const product = await this.prisma.product.findUnique({ where: { id: item.productId } });
              if (!product) throw new Error(`Producto ${item.productId} no encontrado`);
              return {
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: product.price,
              };
            })
          ),
        },
      },
      include: { items: true },
    });
    return toDomainOrder(created);
  }

  async findAll(): Promise<Order[]> {
    const list = await this.prisma.order.findMany({
      include: { items: true },
      orderBy: { id: "desc" },
    });
    return list.map(toDomainOrder);
  }

  async findById(id: number): Promise<Order | null> {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });
    return order ? toDomainOrder(order) : null;
  }

  async updateStatus(id: number, status: OrderStatus): Promise<Order | null> {
    const updated = await this.prisma.order.update({
      where: { id },
      data: { status },
      include: { items: true },
    }).catch(() => null);
    return updated ? toDomainOrder(updated) : null;
  }
}
