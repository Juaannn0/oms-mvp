/**
 * Tests unitarios para ProductService.
 * Usan mocks del repositorio; no tocan la base de datos.
 */

import { ProductService } from "../src/application/productService";
import type { ProductRepository } from "../src/application/ports";
import type { Product, CreateProductInput } from "../src/domain/product";

describe("ProductService", () => {
  const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    description: "Desc",
    price: 10.5,
    sku: "SKU-1",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepo: ProductRepository = {
    create: jest.fn().mockResolvedValue(mockProduct),
    findAll: jest.fn().mockResolvedValue([mockProduct]),
    findById: jest.fn().mockResolvedValue(mockProduct),
  };

  const service = new ProductService(mockRepo);

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("createProduct", () => {
    it("delega en el repositorio con los datos correctos", async () => {
      const input: CreateProductInput = { name: "Test", price: 9.99 };
      const result = await service.createProduct(input);
      expect(mockRepo.create).toHaveBeenCalledWith(input);
      expect(result).toEqual(mockProduct);
    });
  });

  describe("listProducts", () => {
    it("devuelve la lista del repositorio", async () => {
      const result = await service.listProducts();
      expect(mockRepo.findAll).toHaveBeenCalled();
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(mockProduct);
    });
  });
});
