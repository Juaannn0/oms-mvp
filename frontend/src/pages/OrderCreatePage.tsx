import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api/client";
import type { CreateOrderInput, Product } from "../types";
import { OrderForm } from "../components/OrderForm";

export function OrderCreatePage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = useCallback(async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleCreate = async (input: CreateOrderInput) => {
    await api.createOrder(input);
    navigate("/orders");
  };

  return (
    <section className="page">
      <div className="page-header">
        <Link to="/orders" className="back-link">
          ← Volver a órdenes
        </Link>
        <h1>Crear orden</h1>
      </div>
      {loading ? (
        <p>Cargando productos…</p>
      ) : (
        <OrderForm products={products} onSubmit={handleCreate} />
      )}
    </section>
  );
}
