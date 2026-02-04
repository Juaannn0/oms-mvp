import { Outlet, Link, useLocation } from "react-router-dom";

export function Layout() {
  const { pathname } = useLocation();
  const isProducts = pathname.startsWith("/products");
  const isOrders = pathname.startsWith("/orders");

  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/products" className="layout-brand">
          OMS MVP
        </Link>
        <nav className="layout-nav">
          <Link
            to="/products"
            className={isProducts && !pathname.includes("/new") ? "active" : ""}
          >
            Productos
          </Link>
          <Link
            to="/products/new"
            className={pathname === "/products/new" ? "active" : ""}
          >
            Nuevo producto
          </Link>
          <Link
            to="/orders"
            className={isOrders && !pathname.includes("/new") ? "active" : ""}
          >
            Órdenes
          </Link>
          <Link
            to="/orders/new"
            className={pathname === "/orders/new" ? "active" : ""}
          >
            Nueva orden
          </Link>
        </nav>
      </header>
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
}
