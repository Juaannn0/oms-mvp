import { useState } from "react";
import type { CreateOrderInput, Product } from "../types";

type Props = {
  products: Product[];
  onSubmit: (data: CreateOrderInput) => Promise<void>;
};

type Line = { productId: number; quantity: number };

export function OrderForm({ products, onSubmit }: Props) {
  const [lines, setLines] = useState<Line[]>([{ productId: 0, quantity: 1 }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addLine = () => setLines((prev) => [...prev, { productId: 0, quantity: 1 }]);
  const removeLine = (index: number) =>
    setLines((prev) => prev.filter((_, i) => i !== index));
  const updateLine = (index: number, field: keyof Line, value: number) =>
    setLines((prev) =>
      prev.map((l, i) => (i === index ? { ...l, [field]: value } : l))
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const items = lines
      .filter((l) => l.productId > 0 && l.quantity > 0)
      .map((l) => ({ productId: l.productId, quantity: l.quantity }));
    if (items.length === 0) {
      setError("Añade al menos un producto con cantidad > 0.");
      return;
    }
    setLoading(true);
    try {
      await onSubmit({ items });
      setLines([{ productId: 0, quantity: 1 }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear orden");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <p>Líneas de la orden:</p>
      {lines.map((line, index) => (
        <div key={index} className="form-row">
          <select
            value={line.productId || ""}
            onChange={(e) =>
              updateLine(index, "productId", parseInt(e.target.value, 10) || 0)
            }
          >
            <option value="">Selecciona producto</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {Number(p.price).toFixed(2)}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            value={line.quantity}
            onChange={(e) =>
              updateLine(index, "quantity", parseInt(e.target.value, 10) || 0)
            }
          />
          <button type="button" onClick={() => removeLine(index)}>
            Quitar
          </button>
        </div>
      ))}
      <button type="button" onClick={addLine}>
        Añadir línea
      </button>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Creando…" : "Crear orden"}
      </button>
    </form>
  );
}
