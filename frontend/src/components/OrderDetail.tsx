import type { Order } from "../types";

type Props = {
  order: Order;
  onClose: () => void;
};

export function OrderDetail({ order, onClose }: Props) {
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <h3>Orden #{order.id}</h3>
        <p><strong>Estado:</strong> <span className={`status status-${order.status.toLowerCase()}`}>{order.status}</span></p>
        <p><strong>Creada:</strong> {new Date(order.createdAt).toLocaleString()}</p>
        {order.items && order.items.length > 0 && (
          <>
            <h4>Items</h4>
            <table>
              <thead>
                <tr>
                  <th>Producto ID</th>
                  <th>Cantidad</th>
                  <th>P. unit.</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((i) => (
                  <tr key={i.id}>
                    <td>{i.productId}</td>
                    <td>{i.quantity}</td>
                    <td>{Number(i.unitPrice).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        <button type="button" onClick={onClose}>Cerrar</button>
      </div>
    </div>
  );
}
