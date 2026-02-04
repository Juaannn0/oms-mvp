import { useNavigate, Link } from "react-router-dom";
import { api } from "../api/client";
import type { CreateProductInput } from "../types";
import { ProductForm } from "../components/ProductForm";

export function ProductCreatePage() {
  const navigate = useNavigate();

  const handleCreate = async (input: CreateProductInput) => {
    await api.createProduct(input);
    navigate("/products");
  };

  return (
    <section className="page">
      <div className="page-header">
        <Link to="/products" className="back-link">
          ← Volver a productos
        </Link>
        <h1>Crear producto</h1>
      </div>
      <ProductForm onSubmit={handleCreate} />
    </section>
  );
}
