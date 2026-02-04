import type { Order } from "../types";

type Props = {
  orders: Order[];
  loading: boolean;
  error: string | null;
  onSelectOrder?: (order: Order) => void;
};

export function OrderList({ orders, loading, error, onSelectOrder }: Props) {
  if (loading) return <p>Cargando órdenes…</p>;
  if (error) return <p className="error">{error}</p>;
  if (orders.length === 0) return <p>No hay órdenes. Crea una arriba.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Estado</th>
          <th>Fecha</th>
          <th>Items</th>
          {onSelectOrder && <th></th>}
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td>{o.id}</td>
            <td><span className={`status status-${o.status.toLowerCase()}`}>{o.status}</span></td>
            <td>{new Date(o.createdAt).toLocaleString()}</td>
            <td>{o.items?.length ?? 0}</td>
            {onSelectOrder && (
              <td>
                <button type="button" onClick={() => onSelectOrder(o)}>
                  Ver estado
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
