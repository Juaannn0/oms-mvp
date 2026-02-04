/**
 * Casos de uso de órdenes: crear, listar y cambiar estado.
 * Orquesta dominio + repositorio; fácil de testear con mocks.
 */

import type { Order, CreateOrderInput, OrderStatus } from "../domain/order";
import { ORDER_STATUSES } from "../domain/order";
import type { OrderRepository } from "./ports";
import type { ProductRepository } from "./ports";

export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository
  ) {}

  async createOrder(input: CreateOrderInput): Promise<Order> {
    return this.orderRepository.create(input);
  }

  async listOrders(): Promise<Order[]> {
    return this.orderRepository.findAll();
  }

  async updateOrderStatus(orderId: number, status: OrderStatus): Promise<Order | null> {
    if (!ORDER_STATUSES.includes(status)) {
      return null;
    }
    return this.orderRepository.updateStatus(orderId, status);
  }
}
