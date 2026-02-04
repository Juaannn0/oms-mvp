import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProductListPage } from "./pages/ProductListPage";
import { ProductCreatePage } from "./pages/ProductCreatePage";
import { OrderListPage } from "./pages/OrderListPage";
import { OrderCreatePage } from "./pages/OrderCreatePage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/products" replace />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="products/new" element={<ProductCreatePage />} />
          <Route path="orders" element={<OrderListPage />} />
          <Route path="orders/new" element={<OrderCreatePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
