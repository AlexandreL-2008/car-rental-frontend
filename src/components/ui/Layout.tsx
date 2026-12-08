import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <header className="navbar">
        <Link to="/" className="brand">
          Car Rental System
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/cars">Cars</NavLink>
          <NavLink to="/customers">Customers</NavLink>
          <NavLink to="/rentals">Rentals</NavLink>
        </nav>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}

export default Layout;