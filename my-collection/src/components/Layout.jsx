import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="navbar">
        <span className="brand">My Collection</span>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/items">Items</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="page-container">
        <Outlet />
      </main>

      <footer className="footer">
        <p>CSE-2340 · My Collection</p>
      </footer>
    </div>
  );
}
