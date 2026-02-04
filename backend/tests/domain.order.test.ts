/**
 * Tests del dominio: validación de estados de orden.
 */

import { ORDER_STATUSES } from "../src/domain/order";

describe("Order domain", () => {
  it("ORDER_STATUSES incluye los estados esperados", () => {
    expect(ORDER_STATUSES).toContain("PENDING");
    expect(ORDER_STATUSES).toContain("CONFIRMED");
    expect(ORDER_STATUSES).toContain("SHIPPED");
    expect(ORDER_STATUSES).toContain("DELIVERED");
    expect(ORDER_STATUSES).toContain("CANCELLED");
    expect(ORDER_STATUSES).toHaveLength(5);
  });
});
