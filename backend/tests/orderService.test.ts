/**
 * Tests unitarios para OrderService.
 * Usan mocks de repositorios; no tocan la base de datos.
 */

import { OrderService } from "../src/application/orderService";
import type { OrderRepository } from "../src/application/ports";
import type { ProductRepository } from "../src/application/ports";
import type { Order, CreateOrderInput, OrderStatus } from "../src/domain/order";

describe("OrderService", () => {
  const mockOrder: Order = {
    id: 1,
    status: "PENDING",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockOrderRepo: OrderRepository = {
    create: jest.fn().mockResolvedValue(mockOrder),
    findAll: jest.fn().mockResolvedValue([mockOrder]),
    findById: jest.fn().mockResolvedValue(mockOrder),
    updateStatus: jest.fn().mockResolvedValue({ ...mockOrder, status: "CONFIRMED" as OrderStatus }),
  };

  const mockProductRepo: ProductRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
  };

  const service = new OrderService(mockOrderRepo, mockProductRepo);

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("createOrder", () => {
    it("delega en el repositorio con los items", async () => {
      const input: CreateOrderInput = { items: [{ productId: 1, quantity: 2 }] };
      const result = await service.createOrder(input);
      expect(mockOrderRepo.create).toHaveBeenCalledWith(input);
      expect(result).toEqual(mockOrder);
    });
  });

  describe("listOrders", () => {
    it("devuelve la lista del repositorio", async () => {
      const result = await service.listOrders();
      expect(mockOrderRepo.findAll).toHaveBeenCalled();
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(mockOrder);
    });
  });

  describe("updateOrderStatus", () => {
    it("actualiza el estado cuando es válido", async () => {
      const result = await service.updateOrderStatus(1, "CONFIRMED");
      expect(mockOrderRepo.updateStatus).toHaveBeenCalledWith(1, "CONFIRMED");
      expect(result?.status).toBe("CONFIRMED");
    });

    it("devuelve null cuando el estado no es válido", async () => {
      const result = await service.updateOrderStatus(1, "INVALID" as OrderStatus);
      expect(mockOrderRepo.updateStatus).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });
  });
});
