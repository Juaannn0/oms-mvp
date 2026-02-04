import type { Product } from "../types";

type Props = {
  products: Product[];
  loading: boolean;
  error: string | null;
};

export function ProductList({ products, loading, error }: Props) {
  if (loading) return <p>Cargando productos…</p>;
  if (error) return <p className="error">{error}</p>;
  if (products.length === 0) return <p>No hay productos. Crea uno arriba.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Precio</th>
          <th>SKU</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.description ?? "—"}</td>
            <td>{Number(p.price).toFixed(2)}</td>
            <td>{p.sku ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
