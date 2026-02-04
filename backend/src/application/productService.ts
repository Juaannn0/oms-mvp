/**
 * Casos de uso de productos: crear y listar.
 * Orquesta dominio + repositorio; fácil de testear con mocks.
 */

import type { Product, CreateProductInput } from "../domain/product";
import type { ProductRepository } from "./ports";

export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async createProduct(input: CreateProductInput): Promise<Product> {
    return this.productRepository.create(input);
  }

  async listProducts(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}
