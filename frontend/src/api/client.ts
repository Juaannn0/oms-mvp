/**
 * Cliente HTTP para la API del backend.
 * Base URL desde variable de entorno (QA/PROD/EC2).
 */

const getBaseUrl = (): string => {
  const url = import.meta.env.VITE_API_URL;
  if (url && typeof url === "string") return url.replace(/\/$/, "");
  // En dev sin .env: proxy en vite apunta /api -> backend (localhost:3000)
  return import.meta.env.DEV ? "/api" : "";
};

async function handleResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  const data = text ? (JSON.parse(text) as T) : ({} as T);
  if (!res.ok) {
    const err = (data as { error?: string })?.error ?? res.statusText;
    throw new Error(err);
  }
  return data;
}

export const api = {
  async getProducts(): Promise<import("../types").Product[]> {
    const res = await fetch(`${getBaseUrl()}/products`);
    return handleResponse(res);
  },

  async createProduct(
    body: import("../types").CreateProductInput
  ): Promise<import("../types").Product> {
    const res = await fetch(`${getBaseUrl()}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return handleResponse(res);
  },

  async getOrders(): Promise<import("../types").Order[]> {
    const res = await fetch(`${getBaseUrl()}/orders`);
    return handleResponse(res);
  },

  async createOrder(
    body: import("../types").CreateOrderInput
  ): Promise<import("../types").Order> {
    const res = await fetch(`${getBaseUrl()}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return handleResponse(res);
  },

  async updateOrderStatus(
    id: number,
    status: import("../types").OrderStatus
  ): Promise<import("../types").Order> {
    const res = await fetch(`${getBaseUrl()}/orders/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    return handleResponse(res);
  },
};
