/**
 * Puertos (interfaces) para los repositorios.
 * La capa de aplicación depende de abstracciones, no de Prisma.
 */

import type { Product, CreateProductInput } from "../domain/product";
import type { Order, CreateOrderInput, OrderStatus } from "../domain/order";

export interface ProductRepository {
  create(data: CreateProductInput): Promise<Product>;
  findAll(): Promise<Product[]>;
  findById(id: number): Promise<Product | null>;
}

export interface OrderRepository {
  create(data: CreateOrderInput): Promise<Order>;
  findAll(): Promise<Order[]>;
  findById(id: number): Promise<Order | null>;
  updateStatus(id: number, status: OrderStatus): Promise<Order | null>;
}
