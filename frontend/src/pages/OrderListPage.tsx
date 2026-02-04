import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import type { Order, Product } from "../types";
import { OrderList } from "../components/OrderList";
import { OrderDetail } from "../components/OrderDetail";

export function OrderListPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ordersData, productsData] = await Promise.all([
        api.getOrders(),
        api.getProducts(),
      ]);
      setOrders(ordersData);
      setProducts(productsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar datos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  return (
    <section className="page">
      <div className="page-header">
        <h1>Órdenes</h1>
        <Link to="/orders/new" className="btn btn-primary">
          Nueva orden
        </Link>
      </div>
      <OrderList
        orders={orders}
        loading={loading}
        error={error}
        onSelectOrder={setSelectedOrder}
      />
      {selectedOrder && (
        <OrderDetail order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </section>
  );
}
